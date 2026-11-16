import Link from "next/link";

// Temporary D-development bridge. B will replace this page with the real
// course quiz list and keep the Take Quiz link targeting D's route.
export default async function QuizDevelopmentEntryPage({
  params,
}: {
  params: Promise<{ cid: string }>;
}) {
  const { cid } = await params;

  return (
    <section className="mx-auto max-w-3xl">
      <div className="rounded border border-yellow-300 bg-yellow-50 p-4 text-yellow-900">
        <p className="font-semibold">Temporary Quiz D development entry</p>
        <p className="mt-1 text-sm">
          B will replace this page with the course quiz list during integration.
        </p>
      </div>
      <article className="mt-4 rounded border border-neutral-300 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold">Quiz 1: Web Development Foundations</h1>
        <p className="mt-2 text-neutral-600">
          Mock quiz used to verify D&apos;s student attempt workflow.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`/courses/${cid}/quizzes/QZ101/take`}
            className="inline-block rounded bg-red-600 px-4 py-2 font-medium text-white no-underline"
          >
            Take Quiz
          </Link>
          <Link
            href={`/courses/${cid}/quizzes/QZ101/preview`}
            className="inline-block rounded border border-red-600 px-4 py-2 font-medium text-red-700 no-underline"
          >
            Preview Quiz
          </Link>
        </div>
      </article>
    </section>
  );
}
