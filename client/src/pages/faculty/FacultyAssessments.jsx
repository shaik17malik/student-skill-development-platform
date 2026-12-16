import React, { useEffect, useState } from 'react';
import { FileUp, FileText, Image as ImageIcon, Plus, Save, Pencil, Download, Trash2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Spinner from '../../components/Spinner';

const emptyQuestion = () => ({
  question: '',
  options: ['', '', '', ''],
  correct_index: 0,
  explanation: '',
  hint: '',
  solution_steps: '',
  difficulty: 'medium',
});
const emptyForm = () => ({
  title: '',
  description: '',
  category_slug: 'general',
  difficulty: 'medium',
  estimated_minutes: 20,
  passing_score: 60,
  status: 'draft',
  questions: [emptyQuestion()],
});
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_FILES = '.pdf,.jpg,.jpeg,.png,.webp';

export default function FacultyAssessments() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm());
  const [sourceFile, setSourceFile] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const response = await api.get('/faculty/assessments');
      if (response.data?.success) setItems(response.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.error?.message || 'Could not load your assessments.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const updateQuestion = (index, key, value) => setForm((current) => ({
    ...current,
    questions: current.questions.map((question, i) => i === index ? { ...question, [key]: value } : question),
  }));
  const updateOption = (questionIndex, optionIndex, value) => setForm((current) => ({
    ...current,
    questions: current.questions.map((question, i) => i === questionIndex
      ? { ...question, options: question.options.map((option, j) => j === optionIndex ? value : option) }
      : question),
  }));

  const reset = () => {
    setEditingId(null);
    setForm(emptyForm());
    setSourceFile(null);
    const input = document.getElementById('faculty-assessment-source');
    if (input) input.value = '';
  };

  const edit = (item) => {
    setEditingId(item.id);
    setSourceFile(null);
    setForm({
      title: item.title || '',
      description: item.description || '',
      category_slug: item.category_slug || 'general',
      difficulty: item.difficulty || 'medium',
      estimated_minutes: item.estimated_minutes || 20,
      passing_score: item.passing_score ?? 60,
      status: item.status === 'published' ? 'published' : 'draft',
      questions: (item.questions || []).map((question) => ({
        ...emptyQuestion(),
        ...question,
        options: question.options || ['', '', '', ''],
      })),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validate = () => {
    if (form.questions.length < 1) {
      toast.error('Add at least one question.');
      return false;
    }
    for (let index = 0; index < form.questions.length; index += 1) {
      const question = form.questions[index];
      if (!question.question.trim() || question.options.length !== 4 || question.options.some((option) => !option.trim())) {
        toast.error('Question ' + (index + 1) + ' needs question text and four filled options.');
        return false;
      }
      if (question.correct_index < 0 || question.correct_index > 3) {
        toast.error('Choose the correct answer for question ' + (index + 1) + '.');
        return false;
      }
    }
    if (!editingId && !sourceFile) {
      toast.error('Attach the PDF or photo used as the assessment source.');
      return false;
    }
    if (sourceFile && sourceFile.size > MAX_FILE_BYTES) {
      toast.error('The source file must be 5 MB or smaller.');
      return false;
    }
    return true;
  };

  const save = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        estimated_minutes: Number(form.estimated_minutes),
        passing_score: Number(form.passing_score),
        questions: form.questions,
      };
      if (editingId) {
        await api.put('/faculty/assessments/' + editingId, payload);
      } else {
        const body = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          body.append(key, key === 'questions' ? JSON.stringify(value) : String(value));
        });
        body.append('source_file', sourceFile);
        await api.post('/faculty/assessments', body);
      }
      toast.success(editingId ? 'Assessment updated.' : 'Assessment created with its source file.');
      reset();
      await load();
    } catch (error) {
      toast.error(error.response?.data?.error?.message || 'Could not save the assessment.');
    } finally {
      setSaving(false);
    }
  };

  const downloadSource = async (item) => {
    try {
      const response = await api.get('/faculty/assessments/' + item.id + '/source', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = item.source_filename || 'assessment-source';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => window.URL.revokeObjectURL(url), 1500);
    } catch (error) {
      toast.error(error.response?.data?.error?.message || 'Could not download the source file.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">Faculty tools</p>
        <h1 className="mt-1 text-2xl font-extrabold text-text-heading">Assessment Authoring</h1>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-text-muted">Attach a PDF or photo as the source, then review and enter the questions and correct answers before saving or publishing.</p>
      </div>

      <Card className="p-5 sm:p-7">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div><h2 className="text-lg font-extrabold text-text-heading">{editingId ? 'Edit assessment' : 'Create assessment'}</h2><p className="mt-1 text-xs text-text-muted">PDF, JPG, PNG and WEBP · maximum 5 MB</p></div>
          {editingId && <Button type="button" variant="secondary" size="sm" onClick={reset}>Cancel edit</Button>}
        </div>

        <form onSubmit={save} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="text-xs font-semibold text-text-muted">Assessment title
              <input required minLength={5} value={form.title} onChange={(e) => update('title', e.target.value)} placeholder="e.g. Quantitative Aptitude – Topic Test" className="mt-1.5 w-full rounded-xl border border-border bg-surface-light p-3 text-sm text-text-heading" />
            </label>
            <label className="text-xs font-semibold text-text-muted">Category slug
              <input value={form.category_slug} onChange={(e) => update('category_slug', e.target.value)} placeholder="quantitative-aptitude" className="mt-1.5 w-full rounded-xl border border-border bg-surface-light p-3 text-sm text-text-heading" />
            </label>
            <label className="text-xs font-semibold text-text-muted md:col-span-2">Description
              <textarea required minLength={10} rows={2} value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Explain what this assessment covers." className="mt-1.5 w-full rounded-xl border border-border bg-surface-light p-3 text-sm text-text-heading" />
            </label>
            <label className="text-xs font-semibold text-text-muted">Difficulty
              <select value={form.difficulty} onChange={(e) => update('difficulty', e.target.value)} className="mt-1.5 w-full rounded-xl border border-border bg-surface-light p-3 text-sm text-text-heading"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select>
            </label>
            <label className="text-xs font-semibold text-text-muted">Publish status
              <select value={form.status} onChange={(e) => update('status', e.target.value)} className="mt-1.5 w-full rounded-xl border border-border bg-surface-light p-3 text-sm text-text-heading"><option value="draft">Save as draft</option><option value="published">Publish for students</option></select>
            </label>
            <label className="text-xs font-semibold text-text-muted">Duration (minutes)
              <input type="number" min={5} max={180} value={form.estimated_minutes} onChange={(e) => update('estimated_minutes', e.target.value)} className="mt-1.5 w-full rounded-xl border border-border bg-surface-light p-3 text-sm text-text-heading" />
            </label>
            <label className="text-xs font-semibold text-text-muted">Passing score (%)
              <input type="number" min={0} max={100} value={form.passing_score} onChange={(e) => update('passing_score', e.target.value)} className="mt-1.5 w-full rounded-xl border border-border bg-surface-light p-3 text-sm text-text-heading" />
            </label>
          </div>

          {!editingId && (
            <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/70 p-5 transition hover:border-violet-500 dark:border-violet-800 dark:bg-violet-950/20">
              <span className="flex items-center gap-2 text-sm font-extrabold text-violet-900 dark:text-violet-100"><FileUp className="h-5 w-5" /> Upload question source</span>
              <span className="mt-1 block text-xs leading-5 text-violet-800/80 dark:text-violet-200/80">Choose a PDF or a clear photo of the question paper. The uploaded file is saved privately with this assessment.</span>
              <input id="faculty-assessment-source" required type="file" accept={ACCEPTED_FILES} onChange={(e) => setSourceFile(e.target.files?.[0] || null)} className="mt-3 block w-full text-xs text-text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-violet-700 file:px-4 file:py-2 file:text-xs file:font-bold file:text-white" />
              {sourceFile && <span className="mt-2 block text-xs font-bold text-emerald-700 dark:text-emerald-300">{sourceFile.name} · {(sourceFile.size / 1024).toFixed(0)} KB</span>}
            </label>
          )}
          {editingId && <p className="rounded-xl bg-slate-50 px-4 py-3 text-xs text-text-muted dark:bg-slate-900/50">The original source file is retained when you edit an assessment.</p>}

          <div className="space-y-4 border-t border-border pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="font-extrabold text-text-heading">Questions ({form.questions.length})</h3><p className="mt-1 text-xs text-text-muted">Enter and verify the question text against the attached source.</p></div><Button type="button" variant="secondary" size="sm" icon={Plus} onClick={() => update('questions', [...form.questions, emptyQuestion()])}>Add question</Button></div>
            {form.questions.map((question, qIndex) => (
              <section key={qIndex} className="space-y-3 rounded-2xl border border-border bg-surface-light p-4">
                <div className="flex items-center justify-between"><h4 className="text-sm font-extrabold text-text-heading">Question {qIndex + 1}</h4><button type="button" disabled={form.questions.length === 1} onClick={() => update('questions', form.questions.filter((_, i) => i !== qIndex))} className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 disabled:opacity-30 dark:hover:bg-rose-950/30" aria-label="Remove question"><Trash2 className="h-4 w-4" /></button></div>
                <textarea required rows={2} value={question.question} onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)} placeholder="Type the question here..." className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-text-heading" />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {question.options.map((option, optionIndex) => (
                    <label key={optionIndex} className={`flex items-center gap-2 rounded-xl border p-2.5 ${question.correct_index === optionIndex ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/20' : 'border-border bg-surface'}`}>
                      <input type="radio" name={`faculty-correct-${qIndex}`} checked={question.correct_index === optionIndex} onChange={() => updateQuestion(qIndex, 'correct_index', optionIndex)} />
                      <input required value={option} onChange={(e) => updateOption(qIndex, optionIndex, e.target.value)} placeholder={`Option ${optionIndex + 1}`} className="min-w-0 flex-1 bg-transparent text-xs text-text-heading outline-none" />
                      {question.correct_index === optionIndex && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                    </label>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="text-[11px] font-semibold text-text-muted">Explanation<textarea rows={2} value={question.explanation || ''} onChange={(e) => updateQuestion(qIndex, 'explanation', e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-surface p-2.5 text-xs text-text-heading" /></label>
                  <label className="text-[11px] font-semibold text-text-muted">Step-by-step solution<textarea rows={2} value={question.solution_steps || ''} onChange={(e) => updateQuestion(qIndex, 'solution_steps', e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-surface p-2.5 text-xs text-text-heading" /></label>
                </div>
              </section>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 border-t border-border pt-5"><Button type="submit" loading={saving} icon={Save}>{editingId ? 'Save changes' : 'Save assessment'}</Button>{editingId && <Button type="button" variant="secondary" onClick={reset}>Cancel</Button>}</div>
        </form>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between gap-3"><div><h2 className="font-extrabold text-text-heading">My assessments</h2><p className="mt-1 text-xs text-text-muted">Assessments created by your faculty account.</p></div><Button type="button" variant="secondary" size="sm" onClick={load}>Refresh</Button></div>
        {loading ? <div className="flex justify-center py-10"><Spinner /></div> : items.length === 0 ? <div className="py-10 text-center text-sm text-text-muted"><FileText className="mx-auto mb-2 h-7 w-7 text-slate-400" />No assessments created yet.</div> : <div className="mt-4 space-y-3">{items.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4"><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="font-bold text-text-heading">{item.title}</h3><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${item.status === 'published' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'}`}>{item.status || 'draft'}</span></div><p className="mt-1 text-xs text-text-muted">{item.questions?.length || 0} questions · {item.difficulty || 'medium'} · {item.estimated_minutes || 20} minutes</p><p className="mt-1 text-[11px] text-text-dim">Source: {item.source_filename || 'Not attached'}</p></div><div className="flex gap-2"><Button type="button" size="sm" variant="secondary" icon={Download} disabled={!item.has_source_file} onClick={() => downloadSource(item)}>Source</Button><Button type="button" size="sm" variant="secondary" icon={Pencil} onClick={() => edit(item)}>Edit</Button></div></div>)}</div>}
      </Card>
      <p className="text-[11px] leading-5 text-text-dim">Note: the uploaded PDF/photo is kept as the reference file. Questions and answer keys must be checked and entered by the faculty member; automatic text extraction is not enabled.</p>
    </div>
  );
}
