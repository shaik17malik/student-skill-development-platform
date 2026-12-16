import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  ChevronRight,
  ChevronLeft,
  Check,
  Lightbulb,
} from 'lucide-react';
import api from '../../services/api';
import Card from '../../components/Card';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Spinner from '../../components/Spinner';
import toast from 'react-hot-toast';

export default function ModuleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessonIds, setCompletedLessonIds] = useState([]);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    fetchModuleDetail();
  }, [id]);

  const fetchModuleDetail = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/modules/${id}`);
      if (res.data?.success) {
        const mod = res.data.data;
        setModule(mod);
        const completed = mod.student_progress?.completed_lesson_ids || [];
        setCompletedLessonIds(completed);

        // Find first incomplete lesson to default active
        const firstIncompleteIdx = mod.lessons?.findIndex(
          (l) => !completed.includes(l.id)
        );
        if (firstIncompleteIdx !== -1 && firstIncompleteIdx !== undefined) {
          setActiveLessonIndex(firstIncompleteIdx);
        }
      }
    } catch (err) {
      toast.error('Failed to load module details.');
      navigate('/student/modules');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteLesson = async (lessonId) => {
    setCompleting(true);
    try {
      const res = await api.post(`/modules/${id}/lessons/${lessonId}/complete`);
      if (res.data?.success) {
        const { points_awarded, completed_lesson_ids, status } = res.data.data;
        setCompletedLessonIds(completed_lesson_ids);

        if (points_awarded > 0) {
          toast.success(`Lesson completed! +${points_awarded} points earned!`);
        } else {
          toast.success('Lesson marked complete.');
        }

        if (status === 'completed') {
          toast.success('🎉 Congratulations! You completed the entire module!');
        }

        // Auto advance to next lesson if available
        if (activeLessonIndex < (module.lessons?.length || 1) - 1) {
          setActiveLessonIndex(activeLessonIndex + 1);
        }
      }
    } catch (err) {
      toast.error('Failed to save lesson progress.');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 flex justify-center">
        <Spinner size="lg" label="Loading module content..." />
      </div>
    );
  }

  if (!module) return null;

  const lessons = module.lessons || [];
  const currentLesson = lessons[activeLessonIndex] || {};
  const isCurrentLessonComplete = completedLessonIds.includes(currentLesson.id);
  const totalLessons = lessons.length;
  const progressPct = Math.round((completedLessonIds.length / Math.max(1, totalLessons)) * 100);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top back navigation & module summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <Link
            to="/student/modules"
            className="p-2 rounded-xl bg-surface border border-border text-text-muted hover:text-text hover:bg-surface-light transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="purple" size="sm">
                {module.category_name}
              </Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-text-heading">
              {module.title}
            </h1>
          </div>
        </div>

        {/* Progress pill */}
        <div className="bg-surface border border-border px-4 py-2 rounded-2xl flex items-center gap-3 shrink-0">
          <div className="text-right">
            <p className="text-[10px] text-text-dim uppercase font-semibold">Progress</p>
            <p className="text-sm font-bold text-text-heading">
              {completedLessonIds.length}/{totalLessons} Topics ({progressPct}%)
            </p>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-border flex items-center justify-center relative">
            <span className="text-xs font-bold text-primary-light">{progressPct}%</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Lessons Sidebar + Content Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Lesson Syllabus Navigator */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-4">
            <h3 className="text-xs font-bold text-text-dim uppercase tracking-wider mb-3 px-2">
              Module Topics
            </h3>
            <div className="space-y-1.5">
              {lessons.map((lesson, idx) => {
                const isComplete = completedLessonIds.includes(lesson.id);
                const isActive = idx === activeLessonIndex;

                return (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      setActiveLessonIndex(idx);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left text-xs transition-all border ${
                      isActive
                        ? 'bg-primary/15 border-primary/40 text-text font-semibold shadow-sm'
                        : 'bg-surface-card border-transparent text-text-muted hover:text-text hover:bg-surface-light'
                    }`}
                  >
                    <div className="shrink-0">
                      {isComplete ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-text-dim" />
                      )}
                    </div>
                    <div className="flex-1 truncate">
                      <p className="truncate">{lesson.title}</p>
                      <span className="text-[10px] text-text-dim">
                        Topic {idx + 1}
                      </span>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-primary-light shrink-0" />}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Learning Objectives Card */}
          <Card className="p-5">
            <h4 className="text-xs font-bold text-text-heading flex items-center gap-1.5 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              Learning Objectives
            </h4>
            <ul className="space-y-2">
              {module.learning_objectives?.map((obj, i) => (
                <li key={i} className="text-xs text-text-muted flex items-start gap-2 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-light mt-1.5 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Right Column: Active Lesson Viewport */}
        <div className="lg:col-span-8 space-y-6">
          <Card className="p-6 sm:p-8">
            {/* Lesson Title & Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 mb-6">
              <div>
                <span className="text-xs text-primary-light font-bold uppercase tracking-wider block mb-1">
                  Topic {activeLessonIndex + 1} of {totalLessons}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-text-heading">
                  {currentLesson.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {isCurrentLessonComplete ? (
                  <Badge variant="success" size="md">
                    <Check className="w-3 h-3" /> Completed
                  </Badge>
                ) : (
                  <Button
                    size="sm"
                    loading={completing}
                    onClick={() => handleCompleteLesson(currentLesson.id)}
                    icon={Check}
                  >
                    Mark as Complete
                  </Button>
                )}
              </div>
            </div>
            {currentLesson.student_intro && (
              <div className="mb-5 rounded-2xl border border-violet-200 bg-violet-50 p-5 dark:border-violet-800/60 dark:bg-violet-950/30">
                <h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-violet-900 dark:text-violet-100">
                  <Lightbulb className="h-4 w-4" /> In simple words
                </h3>
                <p className="text-sm leading-7 text-violet-900/85 dark:text-violet-100/85">{currentLesson.student_intro}</p>
              </div>
            )}

            {toYoutubeEmbedUrl(currentLesson.video_url) && (
              <section className="mb-6 overflow-hidden rounded-2xl border border-violet-200 bg-violet-50 p-4 dark:border-violet-800/60 dark:bg-violet-950/20">
                <div className="mb-3"><p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Lesson video</p><h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">Watch this lecture</h3></div>
                <div className="aspect-video overflow-hidden rounded-xl bg-slate-950">
                  <iframe
                    src={toYoutubeEmbedUrl(currentLesson.video_url)}
                    title={`${currentLesson.title || 'Lesson'} lecture`}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </section>
            )}
            {currentLesson.description || currentLesson.content ? (
              <div className="mb-6 rounded-2xl border border-border bg-surface-light p-5 sm:p-6">
                <h3 className="mb-3 text-sm font-extrabold text-text-heading">Topic Explanation</h3>
                <LessonExplanation content={currentLesson.content || currentLesson.description} />
              </div>
            ) : (
              <div className="mb-6 rounded-xl border border-dashed border-border bg-surface-light p-5 text-sm text-text-muted">
                Start with the worked examples below, then try the practice questions.
              </div>
            )}

            {currentLesson.examples?.length > 0 && (
              <section className="mb-7 space-y-3">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary-light">Learn by seeing</p>
                  <h3 className="mt-1 text-lg font-extrabold text-text-heading">Worked Examples</h3>
                  <p className="mt-1 text-xs leading-5 text-text-muted">Read each solution step by step. Try solving it yourself before looking at the answer.</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {currentLesson.examples.map((example, index) => (
                    <WorkedExample key={index} example={example} index={index} />
                  ))}
                </div>
              </section>
            )}

            {currentLesson.practical_exercises?.length > 0 && (
              <section className="mb-7 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/20">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">Your turn</p>
                <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-slate-100">Practice Questions</h3>
                <p className="mb-3 mt-1 text-xs text-slate-600 dark:text-slate-300">Solve these on your own. Write down your steps, not just the final answer.</p>
                <ol className="space-y-3">
                  {currentLesson.practical_exercises.map((exercise, index) => (
                    <li key={index} className="flex gap-3 text-sm leading-6 text-slate-800 dark:text-slate-200">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-extrabold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">{index + 1}</span>
                      <span>{exercise}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {currentLesson.knowledge_checks?.length > 0 && (
              <section className="mb-7 space-y-3">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-primary-light">Check what you learned</p>
                  <h3 className="mt-1 text-lg font-extrabold text-text-heading">Quick Self-check</h3>
                </div>
                {currentLesson.knowledge_checks.map((check, index) => (
                  <KnowledgeCheckCard key={index} check={check} index={index} />
                ))}
              </section>
            )}

            {/* Bottom Lesson Navigation Footbar */}
            <div className="flex items-center justify-between pt-6 border-t border-border">
              <Button
                variant="secondary"
                size="sm"
                disabled={activeLessonIndex === 0}
                onClick={() => {
                  setActiveLessonIndex(activeLessonIndex - 1);
                }}
                icon={ChevronLeft}
              >
                Previous Lesson
              </Button>

              <div className="flex items-center gap-2">
                {!isCurrentLessonComplete && (
                  <Button
                    size="sm"
                    loading={completing}
                    onClick={() => handleCompleteLesson(currentLesson.id)}
                    icon={Check}
                  >
                    Complete & Continue
                  </Button>
                )}

                {activeLessonIndex < totalLessons - 1 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setActiveLessonIndex(activeLessonIndex + 1);
                    }}
                    icon={ChevronRight}
                    iconPosition="right"
                  >
                    Next Lesson
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}


function LessonExplanation({ content }) {
  const lines = String(content || '').split('\n');
  return (
    <div className="space-y-2 text-sm leading-7 text-text-muted">
      {lines.map((raw, index) => {
        const line = raw.trim();
        if (!line) return <div key={index} className="h-1" />;
        if (line.startsWith('### ')) return <h4 key={index} className="pt-2 text-base font-extrabold text-text-heading">{inlineLessonText(line.slice(4), `h-${index}`)}</h4>;
        if (line.startsWith('## ')) return <h3 key={index} className="pt-2 text-lg font-extrabold text-text-heading">{inlineLessonText(line.slice(3), `h-${index}`)}</h3>;
        if (line.startsWith('- ')) return <div key={index} className="flex items-start gap-2 pl-1"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-light" /><span>{inlineLessonText(line.slice(2), `b-${index}`)}</span></div>;
        return <p key={index}>{inlineLessonText(line, `p-${index}`)}</p>;
      })}
    </div>
  );
}

function inlineLessonText(value, keyPrefix) {
  return String(value).split(/(\*\*.*?\*\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={keyPrefix + index} className="font-extrabold text-text-heading">{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={keyPrefix + index} className="rounded bg-slate-200 px-1.5 py-0.5 text-[0.9em] font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-100">{part.slice(1, -1)}</code>;
    return part;
  });
}

function WorkedExample({ example, index }) {
  const lines = String(example || '').split('\n');
  const title = lines[0] || `Example ${index + 1}`;
  const steps = lines.slice(1).join('\n');
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/80 sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-100 text-xs font-extrabold text-violet-800 dark:bg-violet-900/60 dark:text-violet-200">{index + 1}</span>
        <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">{title}</h4>
      </div>
      {steps ? <p className="whitespace-pre-line pl-9 text-sm leading-7 text-slate-700 dark:text-slate-200">{steps}</p> : <p className="text-sm leading-7 text-slate-700 dark:text-slate-200">{example}</p>}
    </article>
  );
}

function KnowledgeCheckCard({ check, index }) {
  const [selected, setSelected] = useState(null);
  const answered = selected !== null;
  const correct = selected === Number(check.correct_index);
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/80">
      <p className="text-sm font-bold leading-6 text-slate-900 dark:text-slate-100">{index + 1}. {check.question}</p>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {(check.options || []).map((option, optionIndex) => (
          <button
            key={optionIndex}
            type="button"
            disabled={answered}
            onClick={() => setSelected(optionIndex)}
            className={`rounded-xl border px-3 py-2.5 text-left text-xs leading-5 transition ${
              answered && optionIndex === Number(check.correct_index)
                ? 'border-emerald-400 bg-emerald-50 font-bold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                : answered && optionIndex === selected
                  ? 'border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-300 hover:bg-violet-50 dark:border-slate-600 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-violet-700 dark:hover:bg-violet-950/30'
            }`}
          >
            {String.fromCharCode(65 + optionIndex)}. {option}
          </button>
        ))}
      </div>
      {answered && (
        <div className={`mt-3 rounded-xl p-3 text-xs leading-5 ${correct ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200' : 'bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200'}`}>
          <strong>{correct ? 'Correct!' : `Not quite. Correct answer: ${check.options?.[check.correct_index] || ''}.`}</strong>
          {check.explanation && <p className="mt-1">{check.explanation}</p>}
          <button type="button" onClick={() => setSelected(null)} className="mt-2 font-bold underline underline-offset-2">Try again</button>
        </div>
      )}
    </article>
  );
}


function toYoutubeEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  try {
    const url = new URL(rawUrl);
    if (!['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtube-nocookie.com'].includes(url.hostname)) return null;
    let videoId = '';
    if (url.hostname === 'youtu.be') videoId = url.pathname.split('/').filter(Boolean)[0] || '';
    else if (url.pathname === '/watch') videoId = url.searchParams.get('v') || '';
    else {
      const match = url.pathname.match(/^\/(?:embed|shorts)\/([A-Za-z0-9_-]{6,})/);
      videoId = match?.[1] || '';
    }
    if (!/^[A-Za-z0-9_-]{6,}$/.test(videoId)) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return null;
  }
}
