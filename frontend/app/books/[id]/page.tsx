import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

const books = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Classic",
    access: "Free",
    initials: "GG",
    cover: "#d6c5a5",
    description:
      "The Great Gatsby explores wealth, love, ambition and the American Dream through the life of Jay Gatsby and his mysterious past.",
  },
  {
    id: "2",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Romance",
    access: "Free",
    initials: "PP",
    cover: "#b8c5ae",
    description:
      "A classic novel following Elizabeth Bennet as she deals with family, relationships, social expectations and her changing feelings towards Mr Darcy.",
  },
  {
    id: "3",
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    access: "Paid",
    initials: "TA",
    cover: "#d7a477",
    description:
      "A young shepherd named Santiago travels in search of treasure and discovers valuable lessons about dreams, purpose and following his own path.",
  },
  {
    id: "4",
    title: "1984",
    author: "George Orwell",
    category: "Fiction",
    access: "Free",
    initials: "1984",
    cover: "#b9b8c8",
    description:
      "A dystopian novel about a society controlled by constant surveillance, propaganda and an authoritarian government.",
  },
];

async function BookDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = books.find((item) => item.id === id);

  if (!book) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] px-6 py-10 text-[#252b25]">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="text-sm font-medium text-[#66836a] hover:underline"
        >
          ← Back to library
        </Link>

        <div className="mt-10 grid gap-12 md:grid-cols-[300px_1fr]">
          <div
            className="flex aspect-[3/4] items-center justify-center rounded-lg p-8 shadow-md"
            style={{ backgroundColor: book.cover }}
          >
            <div className="flex h-full w-full flex-col items-center justify-center border border-current/30 text-center text-[#493c2b]">
              <span className="text-xs tracking-widest">READORA</span>
              <h2 className="mt-8 font-serif text-5xl font-semibold">
                {book.initials}
              </h2>
              <div className="mt-5 h-px w-12 bg-current" />
              <p className="mt-5 px-3 font-serif text-lg">{book.title}</p>
              <p className="mt-4 text-xs">{book.author}</p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <span className="text-sm font-medium uppercase tracking-widest text-[#789078]">
              {book.category}
            </span>

            <h1 className="mt-3 text-4xl font-semibold leading-tight">
              {book.title}
            </h1>

            <p className="mt-3 text-lg text-[#85867e]">
              By {book.author}
            </p>

            <span
              className={`mt-6 w-fit rounded-full px-4 py-2 text-xs font-semibold ${
                book.access === "Free"
                  ? "bg-[#e9eee7] text-[#42664c]"
                  : "bg-[#294c3b] text-white"
              }`}
            >
              {book.access} access
            </span>

            <div className="mt-9">
              <h2 className="text-xl font-semibold">About this book</h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-[#77786f]">
                {book.description}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                disabled
                className="cursor-not-allowed rounded-lg bg-[#294c3b] px-7 py-3 text-sm font-medium text-white opacity-60"
              >
                Reading feature coming soon
              </button>

              <Link
                href="/"
                className="rounded-lg border border-[#dcded5] px-7 py-3 text-sm font-medium text-[#294c3b] transition hover:bg-[#e9eee7]"
              >
                Explore more books
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function BookDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#faf9f6]">
          <p className="text-[#66836a]">Loading book...</p>
        </main>
      }
    >
      <BookDetailsContent params={params} />
    </Suspense>
  );
}