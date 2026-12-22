import { useState } from "react";
import { courses, type Course } from "../data/courses";

const key = "techbuddy.academy.v1";
type Progress = { selected: string; completed: Record<string, string[]> };
function load(): Progress {
  const result: Progress = { selected: courses[0].id, completed: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    if (courses.some((c) => c.id === saved?.selected))
      result.selected = saved.selected;
    for (const course of courses) {
      const ids = saved?.completed?.[course.id];
      if (Array.isArray(ids))
        result.completed[course.id] = course.lessons
          .map((l) => l.id)
          .filter((id) => ids.includes(id));
    }
  } catch {
    /* A damaged or unavailable store starts a fresh demo. */
  }
  return result;
}

export function useLearningProgress() {
  const [progress, setProgress] = useState(load);
  const [temporary, setTemporary] = useState(false);
  const course = courses.find((c) => c.id === progress.selected)!;
  const done = progress.completed[course.id] ?? [];
  const next = course.lessons.findIndex((l) => !done.includes(l.id));
  function save(value: Progress) {
    setProgress(value);
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }
  function update(ids: string[]) {
    save({
      ...progress,
      completed: { ...progress.completed, [course.id]: ids },
    });
  }
  return {
    course,
    done,
    next,
    temporary,
    select: (selected: Course) => save({ ...progress, selected: selected.id }),
    complete: (id: string) => {
      if (!done.includes(id) && course.lessons.some((l) => l.id === id))
        update([...done, id]);
    },
    reset: () => update([]),
  };
}
export type Learning = ReturnType<typeof useLearningProgress>;
