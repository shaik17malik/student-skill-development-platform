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

function getVideoEmbedConfig(lesson) {
  const url = lesson?.video_url;
  if (!url) return null;
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (ytMatch) {
    const params = new URLSearchParams({ rel: '0', modestbranding: '1' });
    if (lesson.video_start_seconds != null) params.set('start', String(lesson.video_start_seconds));
    if (lesson.video_end_seconds != null) params.set('end', String(lesson.video_end_seconds));
    return { type: 'youtube', src: `https://www.youtube.com/embed/${ytMatch[1]}?${params.toString()}` };
  }
  return { type: 'video', src: url };
}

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
  const videoEmbed = getVideoEmbedConfig(currentLesson);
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
                        Topic {idx + 1} • {lesson.estimated_minutes || 15} mins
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

            {/* Embedded Topic Video Player */}
            {videoEmbed && (
              <div className="mb-6 rounded-xl overflow-hidden border border-border bg-black aspect-video">
                {videoEmbed.type === 'youtube' ? (
                  <iframe
                    key={currentLesson.id}
                    src={videoEmbed.src}
                    title={currentLesson.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={currentLesson.id}
                    src={videoEmbed.src}
                    controls
                    className="w-full h-full"
                  />
                )}
              </div>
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
