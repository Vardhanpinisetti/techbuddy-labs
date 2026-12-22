import { useEffect, useRef } from "react";
import {
  Check,
  ChevronRight,
  RotateCcw,
  ArrowRight,
  X,
  NotebookPen,
} from "lucide-react";
import type { Learning } from "../../hooks/useLearningProgress";

export type View = "overview" | "reset" | number;
type Props = { learning: Learning; show: (view: View) => void };
function Lessons({ learning: { course, done }, show }: Props) {
  return (
    <ol className="ac-lessons">
      {course.lessons.map((l, i) => {
        const complete = done.includes(l.id);
        return (
          <li key={l.id}>
            <button onClick={() => show(i)} aria-haspopup="dialog">
              <b>
                {complete ? (
                  <Check size={18} aria-label="Completed" />
                ) : (
                  String(i + 1).padStart(2, "0")
                )}
              </b>
              {l.title}
              <ChevronRight size={17} />
            </button>
          </li>
        );
      })}
    </ol>
  );
}
function Resume({ learning: { done, next }, show }: Props) {
  return (
    <button className="btn" onClick={() => show(Math.max(next, 0))}>
      {next < 0
        ? "Review Lessons"
        : done.length
          ? "Continue Learning"
          : "Start Learning"}
      <ArrowRight />
    </button>
  );
}
export function Progress({ learning, show }: Props) {
  const { course, done, next, temporary } = learning,
    total = course.lessons.length,
    percent = (done.length / total) * 100;
  return (
    <section id="learning" className="wrap ac-block">
      <div className="label">Your progress</div>
      <h2>My Learning</h2>
      <div className="ac-panel ac-progress">
        <div>
          <h3>{course.title}</h3>
          <div className="ac-track" role="status">
            <span>
              {done.length} of {total} lessons completed
            </span>
            <strong>{percent}%</strong>
          </div>
          <div
            className="ac-bar"
            role="progressbar"
            aria-label="Course progress"
            aria-valuenow={percent}
          >
            <div style={{ width: percent + "%" }} />
          </div>
          {next < 0 && <p>Demo course complete! Revisit any lesson below.</p>}
          <div className="ac-buttons">
            <Resume learning={learning} show={show} />
            <button
              aria-disabled={!done.length}
              onClick={() => {
                if (done.length) show("reset");
              }}
            >
              <RotateCcw size={16} />
              Reset Progress
            </button>
          </div>
          <p className="ac-storage">
            {temporary
              ? "Browser storage unavailable. Progress lasts until you leave this page."
              : "Demo progress is saved only in this browser. No account is required."}
          </p>
        </div>
        <Lessons learning={learning} show={show} />
      </div>
    </section>
  );
}

export function CourseDialog({
  learning,
  show,
  view,
  close,
}: Props & { view: View; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null),
    heading = useRef<HTMLHeadingElement>(null);
  const { course, done, complete, next } = learning;
  const lesson = typeof view === "number" ? course.lessons[view] : null;
  const finished = lesson && done.includes(lesson.id);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [view]);
  return (
    <dialog
      className="ac-modal"
      aria-labelledby="course-title"
      ref={ref}
      onClose={close}
    >
      <div className="ac-modal-top">
        <b>
          {view === "overview" ? course.level + " · Demo course" : course.title}
        </b>
        <button aria-label="Close" onClick={() => ref.current?.close()}>
          <X />
        </button>
      </div>
      {typeof view === "number" && (
        <div id="lesson-position">
          Lesson {view + 1} of {course.lessons.length}
        </div>
      )}
      <h2
        aria-describedby={lesson ? "lesson-position" : undefined}
        id="course-title"
        ref={heading}
        tabIndex={-1}
      >
        {lesson?.title ?? (view === "reset" ? "Reset progress?" : course.title)}
      </h2>
      {view === "reset" ? (
        <>
          <p>This clears completed lessons for this course only.</p>
          <div className="ac-buttons">
            <button
              className="btn"
              onClick={() => {
                learning.reset();
                ref.current?.close();
              }}
            >
              Reset this course
            </button>
            <button onClick={() => ref.current?.close()}>Cancel</button>
          </div>
        </>
      ) : lesson ? (
        <>
          <p>{lesson.content}</p>
          <h3>Key points</h3>
          <ul>
            {lesson.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div className="ac-exercise">
            <h3>
              <NotebookPen size={20} /> Practice exercise
            </h3>
            <p>{lesson.practiceExercise}</p>
          </div>
          <p role="status">
            {finished
              ? (next < 0 ? "Demo course complete!" : "Lesson completed. ") +
                " " +
                done.length +
                " of " +
                course.lessons.length +
                " lessons completed."
              : ""}
          </p>
          <div className="ac-buttons">
            {!finished ? (
              <button className="btn" onClick={() => complete(lesson.id)}>
                Mark as Complete <Check />
              </button>
            ) : next >= 0 ? (
              <button className="btn" onClick={() => show(next)}>
                Continue Learning <ArrowRight />
              </button>
            ) : (
              <button className="btn" onClick={() => ref.current?.close()}>
                Done
              </button>
            )}
            <button onClick={() => show("overview")}>Course overview</button>
          </div>
        </>
      ) : (
        <>
          <p>{course.description}</p>
          <h3>What you’ll learn</h3>
          <ul>
            {course.learningOutcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Sample lessons</h3>
          <Lessons learning={learning} show={show} />
          <div className="ac-buttons">
            <Resume learning={learning} show={show} />
          </div>
        </>
      )}
    </dialog>
  );
}
