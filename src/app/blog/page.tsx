import { withRouteSocial } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Icon } from "@/components/Icons";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";
import { sortedPosts, unsplash } from "@/lib/blog";

export const metadata: Metadata = withRouteSocial(
  {
    title: { absolute: "NYC Painting Guides, Costs & Surface Prep" },
    description:
      "Compare NYC painting costs, plan drywall repairs and choose finishes. Explore practical guides for apartments, commercial spaces and managed buildings.",
    alternates: { canonical: "/blog" },
  },
  "/blog",
);

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndex() {
  const [featured, ...rest] = sortedPosts;
  const categories = [...new Set(rest.map((post) => post.category))];
  const byCategory = new Map(
    categories.map((category) => [
      category,
      rest.filter((post) => post.category === category),
    ]),
  );

  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <PageHero
        eyebrow="The blog"
        title="Painting tips & guides for New Yorkers"
        subtitle="Real, useful advice from the crews painting NYC apartments, brownstones, and businesses every day — costs, colors, prep, and the decisions that actually matter."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />

      <section className="container-x py-16 lg:py-24">
        {/* Featured post */}
        <div>
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid lg:grid-cols-2 gap-8 lg:gap-12 items-center card overflow-hidden transition-all"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px] overflow-hidden">
              <Image
                src={unsplash(featured.cover.id, 1200)}
                alt={featured.cover.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                priority
              />
            </div>
            <div className="p-7 lg:pr-12 lg:py-10">
              <div className="flex items-center gap-3 text-sm text-[var(--color-muted)]">
                <span className="inline-flex items-center rounded-none bg-[var(--color-green)]/12 text-[var(--color-green-600)] px-3 py-1 font-semibold text-xs uppercase tracking-wide">
                  {featured.category}
                </span>
                <span>{formatDate(featured.date)}</span>
                <span>· {featured.readMinutes} min read</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl mt-4 leading-tight group-hover:text-[var(--color-green-600)] transition-colors">
                {featured.title}
              </h2>
              <p className="mt-4 text-[var(--color-muted)] leading-relaxed text-lg">
                {featured.excerpt}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-[var(--color-green-600)]">
                Read article{" "}
                <Icon.arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </Link>
        </div>

        <aside className="mt-9 bg-ink text-cream p-6 sm:p-9 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p className="text-xs tracking-widest uppercase">
              Field guides · 50 Hudson Street
            </p>
            <h2 className="font-display text-3xl mt-3">
              From the first wall cut to Full Gloss
            </h2>
            <p className="mt-2">
              Explore nine practical guides from a Tribeca showroom repair, or
              build a brief for your own wall.
            </p>
          </div>
          <div className="flex flex-col gap-3 underline underline-offset-4">
            <Link href="/showroom-repair-guide">Browse the field guide →</Link>
            <Link href="/showroom-repair-guide#wall-brief">
              Build a repair brief →
            </Link>
          </div>
        </aside>
        <nav aria-label="Guide topics" className="mt-10 flex flex-wrap gap-3">
          {categories.map((category, index) => (
            <a
              key={category}
              href={"#guide-topic-" + index}
              className="rounded-none border border-[var(--color-line)] px-4 py-2 text-sm font-semibold"
            >
              {category}
            </a>
          ))}
        </nav>
        {categories.map((category, index) => {
          const group = byCategory.get(category) ?? [];
          const limit = group.length > 9 ? 3 : group.length;
          return (
            <section
              key={category}
              id={"guide-topic-" + index}
              className="mt-12 scroll-mt-36"
            >
              <h2 className="font-display text-3xl">{category}</h2>
              <div className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {group.slice(0, limit).map((p) => (
                  <div key={p.slug} className="flex flex-col">
                    <Link
                      prefetch={false}
                      href={`/blog/${p.slug}`}
                      className="group card overflow-hidden flex flex-col transition-all"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={unsplash(p.cover.id, 800)}
                          alt={p.cover.alt}
                          width={400}
                          height={250}
                          className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
                          <span className="font-semibold text-[var(--color-green-600)] uppercase tracking-wide">
                            {p.category}
                          </span>
                          <span>· {p.readMinutes} min</span>
                        </div>
                        <h3 className="font-display text-xl mt-3 leading-snug group-hover:text-[var(--color-green-600)] transition-colors">
                          {p.title}
                        </h3>
                        <p className="mt-2 text-sm text-[var(--color-muted)] leading-relaxed line-clamp-3 flex-1">
                          {p.excerpt}
                        </p>
                        <span className="mt-4 text-sm text-[var(--color-muted)]">
                          {formatDate(p.date)}
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
              {group.length > limit && (
                <ul className="mt-6 grid sm:grid-cols-2 gap-x-8">
                  {group.slice(limit).map((post) => (
                    <li key={post.slug} className="border-t">
                      <Link
                        prefetch={false}
                        href={"/blog/" + post.slug}
                        className="flex justify-between gap-3 py-4 hover:underline underline-offset-4"
                      >
                        {post.title}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </section>

      <CTASection
        title="Turn the plan into a finished room."
        subtitle="Put our advice to work with a clear, no-obligation project estimate."
      />
      <div className="h-20" />
    </>
  );
}
