type Level = "Beginner" | "Intermediate";

type Course = {
  id: number;
  title: string;
  description: string;
  level: Level;
};

// Sample data — kept in code for now; can move to a file or database later.
const courses: Course[] = [
  {
    id: 1,
    title: " TypeScript",
    description:
      "Learn types, interfaces and how TypeScript catches bugs before you run your code.",
    level: "Beginner",
  },
  {
    id: 2,
    title: "Styling with Tailwind CSS",
    description:
      "Build clean, responsive layouts quickly using utility classes instead of custom CSS.",
    level: "Beginner",
  },
  {
    id: 3,
    title: "Next.js App Router",
    description:
      "Understand layouts, pages and Server Components to structure a real Next.js app.",
    level: "Intermediate",
  },
  {
    id: 4,
    title: "Intro to Supabase",
    description:
      "Set up a hosted Postgres database, authentication and storage for your app in minutes.",
    level: "Beginner",
  },
];

const levelStyles: Record<Level, string> = {
  Beginner: "bg-emerald-100 text-emerald-800",
  Intermediate: "bg-amber-100 text-amber-800",
};

export default function Home() {
  return (
    <div className="flex-1 bg-zinc-50 text-zinc-900">
      <header className="bg-blue-900 text-white">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <h1 className="text-3xl font-bold tracking-tight">Mini Courses</h1>
          <p className="mt-2 text-blue-100">
            Short, focused lessons to level up your skills.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <li
              key={course.id}
              className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <span
                className={`self-start rounded-full px-3 py-1 text-xs font-medium ${levelStyles[course.level]}`}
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
      </main>
    </div>
  );
}
