import { Suspense } from "react";
import { supabase } from "@/lib/supabase";

type Level = "Beginner" | "Intermediate";

type Course = {
  id: number;
  title: string;
  description: string;
  level: Level;
};

const levelStyles: Record<Level, string> = {
  Beginner: "bg-emerald-100 text-emerald-800",
  Intermediate: "bg-amber-100 text-amber-800",
};

// Loads courses from the Supabase "courses" table on each request.
async function CourseList() {
  const { data, error } = await supabase
    .from("courses")
    .select("id, title, description, level")
    .order("id");
  const courses = data as Course[] | null;

  if (error) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-red-700">
        Couldn&apos;t load courses: {error.message}
      </p>
    );
  }

  if (!courses || courses.length === 0) {
    return <p className="text-zinc-600">No courses yet.</p>;
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <li
          key={course.id}
          className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
        >
          <span
            className={`self-start rounded-full px-3 py-1 text-xs font-medium ${
              levelStyles[course.level] ?? "bg-zinc-100 text-zinc-800"
            }`}
          >
            {course.level}
          </span>
          <h2 className="mt-4 text-lg font-semibold">{course.title}</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            {course.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="flex-1 bg-zinc-50 text-zinc-900">
      <main className="mx-auto max-w-5xl px-6 py-10">
        <Suspense fallback={<p className="text-zinc-600">Loading courses…</p>}>
          <CourseList />
        </Suspense>
      </main>
    </div>
  );
}
