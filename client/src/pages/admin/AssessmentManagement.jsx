import React, { useEffect, useRef, useState } from 'react';
import { Plus, Save, Trash2, Pencil, RefreshCw, Upload, FileText, ClipboardList } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../services/api';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Spinner from '../../components/Spinner';

const blankQuestion = () => ({ question: '', options: ['', '', '', ''], correct_index: 0, explanation: '', hint: '', solution_steps: '', difficulty: 'medium' });
const blankForm = () => ({ title: '', description: '', category_slug: 'general', difficulty: 'medium', estimated_minutes: 20, passing_score: 60, status: 'draft', questions: [blankQuestion()] });

export default function AssessmentManagement() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blankForm());
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pdfFile, setPdfFile] = useState(null);
  const [importing, setImporting] = useState(false);
  const [importInfo, setImportInfo] = useState('');
  const pdfInputRef = useRef(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/assessments');
      if (res.data?.success) setItems(res.data.data || []);
    } catch (error) {
      toast.error(error.response?.data?.error?.message || 'Unable to load assessments.');
    } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  const updateQuestion = (index, key, value) => setForm((old) => ({ ...old, questions: old.questions.map((q, i) => i === index ? { ...q, [key]: value } : q) }));
  const updateOption = (qIndex, optionIndex, value) => setForm((old) => ({ ...old, questions: old.questions.map((q, i) => i === qIndex ? { ...q, options: q.options.map((o, j) => j === optionIndex ? value : o) } : q) }));

  const edit = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title || '', description: item.description || '', category_slug: item.category_slug || 'general',
      difficulty: item.difficulty || 'medium', estimated_minutes: item.estimated_minutes || item.duration_minutes || 20,
      passing_score: item.passing_score ?? 60, status: item.status === 'published' ? 'published' : 'draft',
      questions: (item.questions || []).map((q) => ({ ...blankQuestion(), ...q, options: q.options || ['', '', '', ''] })),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const save = async (event) => {
    event.preventDefault();
    if (form.questions.some((q) => !q.question.trim() || q.options.filter((o) => o.trim()).length !== 4 || !q.options[q.correct_index]?.trim())) {
      toast.error('Every question needs text, four options, and a valid correct answer.');
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form, estimated_minutes: Number(form.estimated_minutes), passing_score: Number(form.passing_score), questions: form.questions };
      if (editingId) await api.put('/admin/assessments/' + editingId, payload);
      else await api.post('/admin/assessments', payload);
      toast.success(editingId ? 'Assessment updated.' : 'Assessment created.');
      setForm(blankForm()); setEditingId(null); setPdfFile(null); setImportInfo(''); if (pdfInputRef.current) pdfInputRef.current.value = ''; await load();
    } catch (error) {
      toast.error(error.response?.data?.error?.message || 'Could not save assessment.');
    } finally { setSaving(false); }
  };


  const importPdf = async (event) => {
    event.preventDefault();
    if (!pdfFile) { toast.error('Choose a PDF question paper first.'); return; }
    const data = new FormData();
    data.append('file', pdfFile);
    setImporting(true);
    try {
      const res = await api.post('/admin/assessments/import-pdf', data);
      const imported = res.data?.data;
      if (!imported?.questions?.length) throw new Error('No questions were extracted.');
      setEditingId(null);
      setForm((old) => ({
        ...old,
        title: old.title || pdfFile.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' '),
        description: old.description || 'Imported from ' + pdfFile.name + '. Review every question and correct answer before publishing.',
        status: 'draft',
        questions: imported.questions.map(({ answer_needs_review, ...q }) => q),
      }));
      const reviewCount = imported.questions.filter((q) => q.answer_needs_review).length;
      setImportInfo(imported.raw_text_preview || '');
      toast.success(imported.question_count + ' questions imported. ' + (reviewCount ? reviewCount + ' correct answers need manual review.' : 'Answer key detected; verify answers before publishing.'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      toast.error(error.response?.data?.error?.message || error.message || 'Could not import this PDF.');
    } finally { setImporting(false); }
  };

  const startTemplate = (name, slug, minutes, count, marks) => {
    setEditingId(null);
    setForm({
      ...blankForm(),
      title: name + ' Assessment',
      description: name + ' assessment for student skill development and placement preparation.',
      category_slug: slug,
      estimated_minutes: minutes,
      passing_score: 60,
      questions: Array.from({ length: 1 }, blankQuestion),
    });
    toast.success(name + ' assessment template selected. Add questions or import a PDF question paper.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const remove = async (item) => {
    if (!window.confirm('Delete "' + item.title + '"? Assessments with student attempts cannot be deleted.')) return;
    try { await api.delete('/admin/assessments/' + item.id); toast.success('Assessment deleted.'); await load(); }
    catch (error) { toast.error(error.response?.data?.error?.message || 'Could not delete assessment.'); }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold text-text-heading">Assessment Management</h1><p className="text-sm text-text-muted mt-1">Create, edit, publish and organize student assessments.</p></div>
        <Button variant="secondary" size="sm" onClick={load} icon={RefreshCw}>Refresh</Button>
      </div>


      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-3"><div className="rounded-xl bg-violet-100 p-2 text-violet-700 dark:bg-violet-900/40 dark:text-violet-200"><ClipboardList className="h-5 w-5" /></div><div><h2 className="font-bold text-text-heading">Assessment Question Banks & Test Configuration</h2><p className="text-xs text-text-muted">Choose a test type, configure it, or import a question paper as PDF.</p></div></div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { name: 'Quantitative Aptitude', slug: 'quantitative-aptitude', questions: '15 questions', duration: 20, marks: '15 marks' },
            { name: 'Logical Reasoning', slug: 'logical-reasoning', questions: '15 questions', duration: 20, marks: '15 marks' },
            { name: 'Verbal Ability', slug: 'verbal-ability', questions: '15 questions', duration: 15, marks: '15 marks' },
            { name: 'Combined Assessment', slug: 'combined', questions: '15 questions', duration: 25, marks: '30 marks' },
          ].map((test) => (
            <div key={test.slug} className="rounded-2xl border border-border bg-surface-light p-4">
              <div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-900/40 dark:text-violet-200">{test.name}</span><span className="text-xs text-text-muted">{test.questions} · {test.duration} mins · {test.marks}</span></div>
              <h3 className="mt-3 font-bold text-text-heading">{test.name} Test</h3>
              <Button className="mt-3" size="sm" variant="secondary" onClick={() => startTemplate(test.name, test.slug, test.duration, 15, test.marks)}>Configure test</Button>
            </div>
          ))}
        </div>
        <form onSubmit={importPdf} className="mt-5 rounded-2xl border border-dashed border-violet-300 bg-violet-50/60 p-4 dark:border-violet-800 dark:bg-violet-950/20">
          <div className="flex items-center gap-2 text-sm font-bold text-text-heading"><FileText className="h-4 w-4 text-violet-600" /> Upload PDF question paper</div>
          <p className="mt-1 text-xs text-text-muted">Supported: text-based PDFs and plain .txt files containing numbered multiple-choice questions with A), B), C), D) options. Scanned/image-only PDFs need OCR and cannot be read by this importer. Extracted questions can be edited before saving.</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input type="file" ref={pdfInputRef} accept="application/pdf,.pdf,text/plain,.txt" onChange={(e) => { setPdfFile(e.target.files?.[0] || null); setImportInfo(''); }} className="min-w-0 flex-1 text-sm text-text-heading file:mr-3 file:rounded-lg file:border-0 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold dark:file:bg-slate-800" />
            {pdfFile && <Button type="button" size="sm" variant="secondary" onClick={() => { setPdfFile(null); setImportInfo(''); if (pdfInputRef.current) pdfInputRef.current.value = ''; }}>Remove file</Button>}<Button type="submit" size="sm" loading={importing} icon={Upload}>Import Questions</Button>
          </div>
          {importInfo && <details className="mt-3 text-xs text-text-muted"><summary className="cursor-pointer font-semibold">View extracted PDF text</summary><pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap rounded-lg bg-white p-3 dark:bg-slate-900">{importInfo}</pre></details>}
        </form>
      </Card>

      <Card className="p-5 sm:p-7">
        <h2 className="text-lg font-bold text-text-heading mb-5">{editingId ? 'Edit Assessment' : 'Create Assessment'}</h2>
        <form onSubmit={save} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="text-sm text-text-muted">Assessment title<input required minLength="5" value={form.title} onChange={(e) => update('title', e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-surface-light p-3 text-text-heading" /></label>
            <label className="text-sm text-text-muted">Category slug<input value={form.category_slug} onChange={(e) => update('category_slug', e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-surface-light p-3 text-text-heading" /></label>
            <label className="text-sm text-text-muted md:col-span-2">Description<textarea required minLength="10" value={form.description} onChange={(e) => update('description', e.target.value)} rows="2" className="mt-1 w-full rounded-xl border border-border bg-surface-light p-3 text-text-heading" /></label>
            <label className="text-sm text-text-muted">Assessment difficulty<select value={form.difficulty} onChange={(e) => update('difficulty', e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-surface-light p-3 text-text-heading"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
            <label className="text-sm text-text-muted">Status<select value={form.status} onChange={(e) => update('status', e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-surface-light p-3 text-text-heading"><option value="draft">Draft</option><option value="published">Published</option></select></label>
            <label className="text-sm text-text-muted">Duration (minutes)<input type="number" min="5" max="180" value={form.estimated_minutes} onChange={(e) => update('estimated_minutes', e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-surface-light p-3 text-text-heading" /></label>
            <label className="text-sm text-text-muted">Passing score (%)<input type="number" min="0" max="100" value={form.passing_score} onChange={(e) => update('passing_score', e.target.value)} className="mt-1 w-full rounded-xl border border-border bg-surface-light p-3 text-text-heading" /></label>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between"><h3 className="font-bold text-text-heading">Questions ({form.questions.length})</h3><Button type="button" variant="secondary" size="sm" icon={Plus} onClick={() => update('questions', [...form.questions, blankQuestion()])}>Add Question</Button></div>
            {form.questions.map((q, qi) => (
              <div key={qi} className="rounded-2xl border border-border bg-surface-light p-4 space-y-3">
                <div className="flex items-center justify-between gap-2"><span className="text-sm font-bold text-text-heading">Question {qi + 1}</span><button type="button" disabled={form.questions.length === 1} onClick={() => update('questions', form.questions.filter((_, i) => i !== qi))} className="text-rose-500 disabled:opacity-30"><Trash2 className="w-4 h-4" /></button></div>
                <textarea required value={q.question} onChange={(e) => updateQuestion(qi, 'question', e.target.value)} placeholder="Write the question..." rows="2" className="w-full rounded-xl border border-border bg-surface p-3 text-text-heading" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((option, oi) => <div key={oi} className="flex items-center gap-2"><input type="radio" name={'correct-' + qi} checked={q.correct_index === oi} onChange={() => updateQuestion(qi, 'correct_index', oi)} aria-label={'Mark option ' + (oi + 1) + ' correct'} /><input value={option} onChange={(e) => updateOption(qi, oi, e.target.value)} placeholder={'Option ' + (oi + 1)} className="min-w-0 flex-1 rounded-lg border border-border bg-surface p-2.5 text-sm text-text-heading" /></div>)}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2"><label className="text-xs text-text-muted">Hint for students<textarea value={q.hint || ''} onChange={(e) => updateQuestion(qi, 'hint', e.target.value)} rows="2" placeholder="Give a helpful clue..." className="mt-1 w-full rounded-lg border border-border bg-surface p-2.5 text-text-heading" /></label><label className="text-xs text-text-muted">Step-by-step solution<textarea value={q.solution_steps || ''} onChange={(e) => updateQuestion(qi, 'solution_steps', e.target.value)} rows="3" placeholder="Explain each solving step..." className="mt-1 w-full rounded-lg border border-border bg-surface p-2.5 text-text-heading" /></label></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2"><label className="text-xs text-text-muted">Question difficulty<select value={q.difficulty} onChange={(e) => updateQuestion(qi, 'difficulty', e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-surface p-2.5 text-text-heading"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label><label className="text-xs text-text-muted">Explanation / hint<textarea value={q.explanation} onChange={(e) => updateQuestion(qi, 'explanation', e.target.value)} rows="2" placeholder="Explain why the correct answer is right..." className="mt-1 w-full rounded-lg border border-border bg-surface p-2.5 text-text-heading" /></label></div>
                <p className="text-[11px] text-text-dim">Select the radio button beside the correct answer. Students see explanations after submission.</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2"><Button type="submit" loading={saving} icon={Save}>{editingId ? 'Save Changes' : 'Create Assessment'}</Button>{editingId && <Button type="button" variant="secondary" onClick={() => { setEditingId(null); setForm(blankForm()); }}>Cancel Edit</Button>}</div>
        </form>
      </Card>

      <Card className="p-5">
        <h2 className="font-bold text-text-heading mb-4">Existing Assessments</h2>
        {loading ? <div className="py-10 flex justify-center"><Spinner /></div> : items.length === 0 ? <p className="text-sm text-text-muted py-6 text-center">No assessments created yet.</p> : <div className="space-y-3">{items.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border p-4"><div className="min-w-0"><h3 className="font-semibold text-text-heading">{item.title}</h3><p className="text-xs text-text-muted mt-1">{item.questions?.length || item.questions_count || 0} questions · {item.difficulty || 'medium'} · {item.status || 'draft'}</p></div><div className="flex gap-2"><Button size="sm" variant="secondary" icon={Pencil} onClick={() => edit(item)}>Edit</Button><Button size="sm" variant="danger" icon={Trash2} onClick={() => remove(item)}>Delete</Button></div></div>)}</div>}
      </Card>
    </div>
  );
}
