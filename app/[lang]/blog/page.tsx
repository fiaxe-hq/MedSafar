import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import { getPostCategories, getPosts, nameOf } from "@/lib/catalog";
import { first } from "@/lib/query";
import { PageShell } from "@/components/site/PageShell";
import { PageHead } from "@/components/catalog/PageHead";
import { Filters, NoResults, ResultCount } from "@/components/catalog/Filters";
import { PostCard } from "@/components/catalog/PostCard";
import { EnquiryBlock } from "@/components/sections/EnquiryBlock";
import { Container } from "@/components/ui/Container";
import { Note, Section } from "@/components/ui/Section";
import { getLang, getText } from "@/lib/i18n/text";
import { languageAlternates } from "@/lib/i18n/alternates";

// The filters come from the address, so the page is drawn for each visit
// rather than cached: with no page built ahead, Next cannot tell on its own.
export const dynamic = "force-dynamic";

/** Shared page: one copy for every country. */

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const { catalog } = await getText();
  const lang = await getLang();
  return {
    title: pageTitle(catalog.blog.heading),
    alternates: languageAlternates("/blog", lang.code),
    description: catalog.blog.meta.description,
  };
}

export default async function Page({ searchParams }: Props) {
  const { catalog } = await getText();
  const text = catalog.blog;
  const category = first((await searchParams).category);

  const [posts, allPosts, categories] = await Promise.all([
    getPosts({ category }),
    getPosts(),
    getPostCategories(),
  ]);
  // Only categories that have a post. With one, there is nothing to filter.
  const used = categories.filter((c) => allPosts.some((p) => p.category === c.slug));

  return (
    <PageShell current="/blog">
      <PageHead
        heading={text.heading}
        intro={text.intro}
        tight
      />

      {used.length > 1 ? (
        <div className="bg-[linear-gradient(to_bottom,var(--color-bg)_50%,var(--color-surface-2)_50%)]">
          <Container>
            <div className="relative rounded-2xl shadow-[0_24px_60px_-20px_rgb(15_40_35/0.25),0_8px_20px_-8px_rgb(15_40_35/0.12)]">
              <Filters
                action="/blog"
                fields={[
                  {
                    name: "category",
                    label: text.filters.category,
                    value: category,
                    options: used.map((c) => ({
                      value: c.slug,
                      label: c.name,
                    })),
                  },
                ]}
              />
            </div>
          </Container>
        </div>
      ) : null}

      <Section tone="quiet" className="!pt-8 sm:!pt-10">
        <ResultCount count={posts.length} />

        {posts.length ? (
          // With two or fewer articles, two wide columns fill the row instead
          // of leaving an empty third.
          <div className={`mt-4 grid gap-5 sm:grid-cols-2 ${posts.length > 2 ? "lg:grid-cols-3" : ""}`}>
            {posts.map((post) => (
              <PostCard
                key={post.slug}
                post={post}
                category={nameOf(categories, post.category)}
                heading="h2"
              />
            ))}
          </div>
        ) : (
          <NoResults action="/blog" />
        )}

        <Note>{text.note}</Note>
      </Section>

      <EnquiryBlock content={{ enquiry: catalog.enquiry }} source="/blog" />
    </PageShell>
  );
}
