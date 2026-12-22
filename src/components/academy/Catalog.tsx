import { Artwork } from "../../Artwork";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Search,
  X,
  Atom,
  Database,
} from "lucide-react";
import { categories, courses, type Course } from "../../data/courses";

type OpenCourse = (course: Course) => void;
function CourseCard({
  course,
  open,
  index,
}: {
  course: Course;
  open: OpenCourse;
  index: number;
}) {
  const Icon = course.id === "backend" ? Database : Atom;
  const artwork =
    course.id === "react"
      ? [course.illustration, "web-development"]
      : [course.illustration];
  return (
    <motion.article
      className="card"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.32, delay: (index % 3) * 0.055 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.dataset.mouse = "true";
        e.currentTarget.style.setProperty(
          "--spot",
          e.clientX - box.left + "px " + (e.clientY - box.top) + "px",
        );
      }}
      onPointerLeave={(e) => delete e.currentTarget.dataset.mouse}
      onPointerCancel={(e) => delete e.currentTarget.dataset.mouse}
    >
      <div className="ac-art" data-course={course.id}>
        {artwork.map((asset) =>
          ["dark", "light"].map((mode) => (
            <Artwork key={asset + mode} light={mode === "light"}>
              <img
                data-asset={asset}
                loading="lazy"
                decoding="async"
                width="480"
                height="360"
                alt=""
                className={mode === "dark" ? "night" : "day"}
                src={
                  import.meta.env.BASE_URL +
                  "assets/services/" +
                  mode +
                  "/" +
                  asset +
                  ".webp"
                }
              />
            </Artwork>
          )),
        )}
        {course.illustration === "software-development" && <Icon aria-hidden />}
      </div>
      <div className="ac-meta">
        <b>{course.level}</b>
        <BookOpen size={16} />
        {course.lessons.length} lessons
      </div>
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <button
        aria-haspopup="dialog"
        aria-label={"View Course · " + course.title}
        onClick={() => open(course)}
      >
        View Course{" "}
        <span>
          <ArrowUpRight size={18} />
        </span>
      </button>
    </motion.article>
  );
}
export default function Catalog({ open }: { open: OpenCourse }) {
  const [query, search] = useState(""),
    [category, filter] = useState("All");
  const term = query.trim().toLowerCase();
  const results = courses.filter((c) => {
    if (category !== "All" && category !== c.category) return false;
    if (!term) return true;
    const text = [
      c.title,
      c.category,
      c.description,
      ...c.learningOutcomes,
      ...c.lessons.flatMap((l) => [
        l.title,
        l.content,
        ...l.points,
        l.practiceExercise,
      ]),
    ]
      .join(" ")
      .toLowerCase();
    // Short skills such as AI should not match words like "maintain".
    return term.length <= 2
      ? text.split(/[^a-z0-9]+/).includes(term)
      : text.includes(term);
  });
  const clear = () => {
    search("");
    filter("All");
  };
  return (
    <section className="wrap ac-catalog" id="courses">
      <div className="ac-toolbar">
        <div>
          <div className="label">Demo courses</div>
          <h2>Explore Courses</h2>
        </div>
        <label className="ac-search">
          <Search size={20} />
          <input
            type="search"
            aria-label="Search courses or skills"
            placeholder="Search courses or skills..."
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="ac-filters" role="group" aria-label="Course categories">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            aria-pressed={category === c}
            onClick={() => filter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="ac-count">
        <p role="status">
          {results.length} {results.length === 1 ? "course" : "courses"}
        </p>
        {(query || category !== "All") && (
          <button onClick={clear}>
            <X size={15} /> Clear filters
          </button>
        )}
      </div>
      {results.length ? (
        <div className="cards grid">
          {results.map((c, i) => (
            <CourseCard key={c.id} course={c} index={i} open={open} />
          ))}
        </div>
      ) : (
        <div className="ac-panel">
          <h3>No courses found</h3>
          <p>
            Try a different skill or clear the filters to see all six demo
            courses.
          </p>
        </div>
      )}
    </section>
  );
}
