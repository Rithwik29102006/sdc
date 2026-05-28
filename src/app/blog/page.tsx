"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { blogPostsStub } from "@/data/blog";
import BlogCard from "@/components/blog/BlogCard";
import AmbientBackground from "@/components/ui/AmbientBackground";
import type { BlogCategory } from "@/types/blog";

const categoryOrder: Array<"all" | BlogCategory> = ["all", "community", "event", "growth", "digital", "article"];

export default function BlogPage() {
  const [filter, setFilter] = useState<"all" | BlogCategory>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const featured = blogPostsStub[0];
  const cards = useMemo(() => {
    const list = blogPostsStub.slice(1);
    return filter === "all" ? list : list.filter((p) => p.category === filter);
  }, [filter]);

  const selected = selectedId ? blogPostsStub.find((p) => p.id === selectedId) : null;

  return (
    <main className="relative pb-20 pt-32 font-body text-on-surface">
      <AmbientBackground />
      <section className="mx-auto mb-24 max-w-7xl px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <button className="group relative block aspect-[16/9] w-full overflow-hidden rounded-xl" onClick={() => setSelectedId(featured.id)}>
              <Image src={featured.coverImage} alt={featured.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute left-6 top-6"><span className="rounded-full bg-[#6063ee] px-4 py-1 text-xs font-bold uppercase tracking-widest text-white">Featured</span></div>
            </button>
          </div>

          <div className="lg:col-span-5">
            <p className="type-kicker mb-4 text-primary">{featured.category}</p>
            <h1 className="type-heading mb-6 text-5xl font-extrabold">{featured.title}</h1>
            <p className="mb-8 text-lg leading-relaxed text-on-surface-variant">{featured.excerpt}</p>
            <div className="mb-8 flex items-center gap-4 text-sm text-on-surface-variant">
              <span className="font-medium text-on-surface">{featured.date}</span>
              <span className="h-1 w-1 rounded-full bg-outline-variant" />
              <span>{featured.readTime}</span>
            </div>
            <button className="group inline-flex items-center gap-2 type-nav text-primary" onClick={() => setSelectedId(featured.id)}>
              Read Article
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto mb-16 max-w-7xl px-8">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-white/5 pb-8">
          <div className="flex flex-wrap gap-4">
            {categoryOrder.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-6 py-2 text-sm font-bold capitalize transition-colors ${
                  filter === cat ? "bg-primary text-black" : "bg-surface-container-high text-on-surface-variant hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-8 md:grid-cols-2 lg:grid-cols-3">
        {cards.map((post) => (
          <BlogCard key={post.id} post={post} onOpen={setSelectedId} />
        ))}
      </section>

      {selected ? (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm" onClick={() => setSelectedId(null)}>
          <article className="mx-auto mt-12 max-h-[85vh] w-[min(920px,92vw)] overflow-y-auto rounded-2xl bg-surface-container p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="relative mb-6 aspect-[16/8] overflow-hidden rounded-xl">
              <Image src={selected.coverImage} alt={selected.title} fill className="object-cover" />
              <button className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-black" onClick={() => setSelectedId(null)}>Close</button>
            </div>
            <h2 className="type-heading text-3xl font-extrabold text-white">{selected.title}</h2>
            <p className="mt-2 text-sm text-on-surface-variant">{selected.date} · {selected.readTime}</p>
            <div className="mt-6 space-y-5 text-on-surface-variant">
              {selected.content.map((block, i) => (
                <section key={`${selected.id}-${i}`} className="space-y-3">
                  {block.title ? <h3 className="text-xl font-bold text-white">{block.title}</h3> : null}
                  {block.paragraphs?.map((p) => <p key={p} className="leading-7">{p}</p>)}
                  {block.bullets ? <ul className="list-disc space-y-2 pl-5">{block.bullets.map((b) => <li key={b}>{b}</li>)}</ul> : null}
                  {block.quote ? <blockquote className="rounded-r-lg border-l-4 border-primary bg-surface-container-high px-4 py-3 italic">{block.quote}</blockquote> : null}
                </section>
              ))}
            </div>
          </article>
        </div>
      ) : null}
    </main>
  );
}
