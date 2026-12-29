import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getHospitalsBySlugs,
  getPost,
  getPostCategories,
  getRelatedPosts,
  getSpecialities,
  getTreatmentsBySlugs,
  nameOf,
} from "@/lib/catalog";
import { PageShell } from "@/components/site/PageShell";
import { PageHead } from "@/components/catalog/PageHead";
import { HospitalCard } from "@/components/catalog/HospitalCard";
import { PostBody, postHeadings, readingMinutes } from "@/components/catalog/PostBody";
import { PostCard, PostDate } from "@/components/catalog/PostCard";
import { TreatmentCard } from "@/components/catalog/TreatmentCard";
import { EnquiryBlock } from "@/components/sections/EnquiryBlock";
import { Figure } from "@/components/ui/Pending";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getLang, getText } from "@/lib/i18n/text";
import { languageAlternates } from "@/lib/i18n/alternates";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd, clip, faqJsonLd, postJsonLd } from "@/lib/seo";
import { Faq } from "@/components/sections/Faq";
import { localPath } from "@/lib/i18n/languages";
import Link from "@/components/ui/Link";
import { btnPrimary } from "@/components/ui/styles";
import { fill } from "@/content/ui";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";

type Props = { params: Promise<{ slug: string }> };

// Drawn on first visit, like every page (see app/[lang]/layout.tsx), so
// records added in /admin get a page too.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang();
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  // A page's openGraph replaces the layout's whole, so the site name, locale and
  // share image are named again here.
  const images =
    post.picture && !post.picture.pending && post.picture.src
      ? [{ url: post.picture.src, alt: post.picture.alt }]
      : [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: post.title }];
  return {
    // Without the brand: with it, an article title is cut off in search results,
    // and Google shows the site name on its own line.
    title: post.title,
    alternates: languageAlternates(`/blog/${post.slug}`, lang.code),
    description: clip(post.summary),
    openGraph: {
      type: "article",
      siteName: "Med Safar India",
      locale: lang.code,
      title: post.title,
      description: clip(post.summary, 200),
      ...(post.date ? { publishedTime: post.date } : {}),
      images,
    },
    twitter: { card: "summary_large_image", title: post.title, description: clip(post.summary, 200), images },
  };
}

/** Links to the main headings of the article. */
function Contents({ headings, className }: { headings: { id: string; text: string }[]; className: string }) {
  return (
    <ul className={className}>
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            className="block py-2 text-base leading-snug text-ink-2 transition-colors hover:text-accent lg:py-1.5 lg:text-sm"
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default async function Page({ params }: Props) {
  const [{ catalog, site }, lang] = await Promise.all([getText(), getLang()]);
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const text = catalog.blog;
  const headings = postHeadings(post.body);
  const minutes = fill(text.detail.readTime, { n: readingMinutes(post.body) });
  const [categories, related, treatments, hospitals, specialities] = await Promise.all([
    getPostCategories(),
    getRelatedPosts(post.slug),
    getTreatmentsBySlugs(post.treatments),
    getHospitalsBySlugs(post.hospitals),
    getSpecialities(),
  ]);

  return (
    <PageShell current="/blog">
      <JsonLd
        data={[
          postJsonLd(
            lang.code,
            post,
            treatments.map((t) => t.name),
          ),
          faqJsonLd(post.faq ?? []),
          breadcrumbJsonLd(lang.code, [
            { name: site.brand.name, path: "/" },
            { name: text.eyebrow, path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <PageHead
        back={{ href: "/blog", label: text.back }}
        heading={post.title}
        intro={post.summary}
        pending={post.pending}
        tight
      />

      <div className="bg-bg pb-14 sm:pb-24">
        <Container>
          {post.picture ? (
            <Figure
              picture={post.picture}
              ratio="aspect-[16/9] sm:aspect-[27/10]"
              className="relative"
              priority
              sizes="(min-width: 1248px) 72rem, 100vw"
            />
          ) : null}

          <div className="mt-8 grid gap-10 sm:mt-12 lg:grid-cols-[minmax(0,44rem)_minmax(0,17rem)] lg:justify-between lg:gap-12">
            <article className="min-w-0">
              <p className="text-base text-ink-3">
                <PostDate post={post} /> · {post.author} · <span className="whitespace-nowrap">{minutes}</span>
              </p>

              {/* The same list sits beside the text on a wide screen. */}
              {headings.length > 2 ? (
                <details className="group accordion mt-6 rounded-lg border border-hairline lg:hidden">
                  <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 px-5 text-base font-medium text-ink">
                    {text.detail.contents}
                    <CaretDownIcon
                      size={18}
                      className="shrink-0 text-accent transition-[rotate] duration-300 group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <Contents headings={headings} className="px-5 pb-4" />
                </details>
              ) : null}

              <div className="mt-8 space-y-5">
                <PostBody body={post.body} />
              </div>

              <p className="mt-12 border-t border-hairline pt-6 text-base text-ink-3">
                {text.detail.disclaimer}{" "}
                <Link
                  href={localPath(lang.code, "/disclaimer")}
                  className="text-accent underline underline-offset-4 transition-colors hover:text-accent-hover"
                >
                  {text.detail.disclaimerLink}
                </Link>
              </p>

              {post.sources?.length ? (
                <div className="mt-8">
                  <h2 className="text-lg font-semibold text-ink">{text.detail.sources}</h2>
                  <ol className="mt-3 list-decimal space-y-1.5 ps-7 text-sm text-ink-3">
                    {post.sources.map((source, i) => (
                      <li key={source.href} id={`source-${i + 1}`} className="scroll-mt-28 rounded-sm target:bg-accent-soft">
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </article>

            {headings.length > 2 ? (
              <aside className="hidden lg:block">
                <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pb-1">
                  <h2 className="text-base font-semibold text-ink">{text.detail.contents}</h2>
                  <Contents headings={headings} className="mt-2" />
                  <a href="#plan" className={`${btnPrimary} mt-6 w-full`}>
                    {site.cta.primary}
                  </a>
                </div>
              </aside>
            ) : null}
          </div>
        </Container>
      </div>

      {post.faq?.length ? <Faq content={{ faq: { heading: text.detail.faq, items: post.faq } }} /> : null}

      {treatments.length || hospitals.length || related.length ? (
        <Section>
          <div className="space-y-14">
            {treatments.length ? (
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{text.detail.treatments}</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {treatments.map((treatment) => (
                    <TreatmentCard
                      key={treatment.slug}
                      treatment={treatment}
                      speciality={nameOf(specialities, treatment.speciality)}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {hospitals.length ? (
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{text.detail.hospitals}</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {hospitals.map((hospital) => (
                    <HospitalCard
                      key={hospital.slug}
                      hospital={hospital}
                      specialities={hospital.specialities
                        .map((s) => nameOf(specialities, s))
                        .join(", ")}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {related.length ? (
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{text.detail.related}</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((other) => (
                    <PostCard
                      key={other.slug}
                      post={other}
                      category={nameOf(categories, other.category)}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </Section>
      ) : null}

      <EnquiryBlock content={{ enquiry: catalog.enquiry }} source={`/blog/${post.slug}`} />
    </PageShell>
  );
}
