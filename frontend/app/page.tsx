
"use client";

import { useState } from "react";
import Link from "next/link";

const books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Classic",
    access: "Free",
    cover: "bg-[#d6c5a5]",
    text: "text-[#493c2b]",
    initials: "GG",
  },
  {
    id: 2,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Romance",
    access: "Free",
    cover: "bg-[#b8c5ae]",
    text: "text-[#304432]",
    initials: "PP",
  },
  {
    id: 3,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    access: "Paid",
    cover: "bg-[#d7a477]",
    text: "text-[#603b27]",
    initials: "TA",
  },
  {
    id: 4,
    title: "1984",
    author: "George Orwell",
    category: "Fiction",
    access: "Free",
    cover: "bg-[#b9b8c8]",
    text: "text-[#37364d]",
    initials: "1984",
  },
];

const categories = ["All", "Fiction", "Classic", "Romance"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#252b25]">
      <header className="border-b border-[#e9e6de] bg-[#faf9f6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#294c3b] text-lg font-semibold text-white">
              R
            </div>
            <span className="text-2xl font-semibold tracking-tight">
              readora
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-[#686b63] md:flex">
            <a href="#home" className="text-[#294c3b]">Home</a>
            <a href="#books" className="transition hover:text-[#294c3b]">
              Explore Books
            </a>
            <a href="#categories" className="transition hover:text-[#294c3b]">
              Categories
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden text-sm font-medium text-[#294c3b] sm:block"
            >
              Log in
            </a>
            <a
              href="/register"
              className="rounded-lg bg-[#294c3b] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#1f392c]"
            >
              Sign up
            </a>
          </div>
        </div>
      </header>

      <section id="home" className="mx-auto max-w-7xl px-6 pb-16 pt-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-6 inline-block rounded-full bg-[#e9eee7] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-[#42664c]">
              Your next chapter starts here
            </span>

            <h1 className="max-w-xl text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
              Discover stories.
              <span className="block text-[#66836a]">
                Find your world.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-[#77786f]">
              Explore a collection of books, discover new authors,
              and enjoy reading wherever you are.
            </p>

            <a
              href="#books"
              className="mt-8 inline-flex rounded-lg bg-[#294c3b] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#1f392c]"
            >
              Explore books
              <span className="ml-3">→</span>
            </a>
          </div>

          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl bg-[#e9e9df] p-8">
            <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-[#d8dfd1]" />
            <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#d7d9c9]" />

            <div className="relative flex items-center gap-4">
              <div className="h-52 w-32 -rotate-12 rounded-md bg-[#a9b49a] p-4 shadow-xl">
                <div className="flex h-full flex-col justify-between border border-white/40 p-3 text-center text-[#344634]">
                  <span className="text-[9px] uppercase tracking-widest">A collection of</span>
                  <span className="text-2xl font-serif">Stories</span>
                  <span className="text-[9px]">READ AND DISCOVER</span>
                </div>
              </div>

              <div className="z-10 h-64 w-40 rotate-3 rounded-md bg-[#f5eee0] p-4 shadow-2xl">
                <div className="flex h-full flex-col items-center justify-between border border-[#b9aa8c] p-3 text-center text-[#51432e]">
                  <span className="text-[9px] uppercase tracking-widest">Readora library</span>
                  <div>
                    <div className="mb-3 text-4xl">✦</div>
                    <span className="font-serif text-3xl">The Art of Reading</span>
                  </div>
                  <span className="text-[9px] tracking-widest">A WORLD OF WORDS</span>
                </div>
              </div>

              <div className="h-48 w-28 rotate-12 rounded-md bg-[#c38f6b] p-3 shadow-xl">
                <div className="flex h-full items-center justify-center border border-white/40 text-center font-serif text-xl text-white">
                  New
                  <br />
                  Worlds
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="books" className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#789078]">YOUR COLLECTION</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Discover books
            </h2>
            <p className="mt-2 text-sm text-[#85867e]">
              Find something interesting to read today.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search books or authors..."
              className="w-full rounded-lg border border-[#e5e2d9] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#a3a39c] focus:border-[#789078]"
            />
            <span className="absolute right-4 top-3 text-[#92958c]">⌕</span>
          </div>
        </div>

        <div id="categories" className="mt-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2 text-sm transition ${
                selectedCategory === category
                  ? "bg-[#294c3b] text-white"
                  : "border border-[#e5e2d9] bg-white text-[#6d7069] hover:border-[#294c3b]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          {filteredBooks.map((book) => (
            <Link href={`/books/${book.id}`} key={book.id} className="group block">
              <div className={`relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg ${book.cover} p-5 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg`}>
                <div className="absolute inset-3 border border-current opacity-20" />
                <div className={`relative text-center ${book.text}`}>
                  <span className="text-xs tracking-widest opacity-60">
                    READORA
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-semibold">
                    {book.initials}
                  </h3>
                  <div className="mx-auto mt-4 h-px w-10 bg-current opacity-40" />
                  <p className="mt-4 text-xs">{book.title}</p>
                </div>

                <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-semibold ${
                  book.access === "Free"
                    ? "bg-white/80 text-[#42664c]"
                    : "bg-[#294c3b] text-white"
                }`}>
                  {book.access}
                </span>
              </div>

              <div className="mt-3">
                <h3 className="font-semibold text-[#30372f]">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm text-[#85867e]">
                  {book.author}
                </p>
                <p className="mt-2 text-xs text-[#789078]">
                  {book.category}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filteredBooks.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg font-medium">No books found.</p>
            <p className="mt-2 text-sm text-[#85867e]">
              Try another title or category.
            </p>
          </div>
        )}
      </section>

      <footer className="mt-16 border-t border-[#e9e6de]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-sm text-[#85867e] sm:flex-row">
          <span className="font-semibold text-[#294c3b]">readora</span>
          <span>Discover. Read. Enjoy.</span>
          <span>© 2026 Readora</span>
        </div>
      </footer>
    </main>
  );
}
