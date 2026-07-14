import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ArrowLeft, User, Plane, CreditCard, MapPin, Share2, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { ArticleCard } from "@/components/shared/article-card";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { ShareButtons } from "@/components/shared/share-buttons";
import { ArticleSchema, BreadcrumbSchema, FAQSchema } from "@/components/schema/json-ld";
import { articles, getArticleBySlug, getRelatedArticles, getArticleCover } from "@/lib/data/articles";
import { categories } from "@/lib/data/site";
import { createPageMetadata } from "@/lib/metadata";

function extractHeadings(content: string): { id: string; text: string; level: number }[] {
  const lines = content.split("\n");
  return lines
    .filter((line) => line.startsWith("##") || line.startsWith("###"))
    .map((line) => {
      const level = line.startsWith("###") ? 3 : 2;
      const text = line.replace(/^#+\s*/, "").trim();
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, "-")
        .slice(0, 50);
      return { id, text, level };
    });
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: "Article Not Found" };
  return createPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    ogType: "article",
    ogImage: getArticleCover(article),
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: "FlyFrequentFlyer Editorial",
    section: categories.find((c) => c.slug === article.category)?.name,
    tags: article.tags,
  });
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const category = categories.find((c) => c.slug === article.category);
  const related = getRelatedArticles(article.slug, article.category, 3);
  const headings = extractHeadings(article.content);
  const isWorldCup = article.category === "world-cup-2026";
  const isCreditCard = article.category === "credit-cards";
  const cover = getArticleCover(article);

  const markdownComponents: Components = {
    h2({ children }) {
      const text = String(children ?? "").trim();
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, "-")
        .slice(0, 50);
      return (
        <h2
          id={id}
          className="scroll-mt-24 text-2xl sm:text-3xl font-bold mt-14 mb-5 text-foreground flex items-center gap-3"
        >
          <span className="inline-flex h-8 w-1.5 rounded-full bg-primary shrink-0" />
          {children}
        </h2>
      );
    },
    h3({ children }) {
      const text = String(children ?? "").trim();
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, "-")
        .slice(0, 50);
      return (
        <h3 id={id} className="scroll-mt-24 text-xl sm:text-2xl font-semibold mt-10 mb-4 text-foreground">
          {children}
        </h3>
      );
    },
    p({ children }) {
      return (
        <p className="mb-5 leading-8 text-muted-foreground">
          {children}
        </p>
      );
    },
    ul({ children }) {
      return <ul className="mb-6 space-y-3 list-disc pl-6 text-muted-foreground marker:text-primary">{children}</ul>;
    },
    ol({ children }) {
      return <ol className="mb-6 space-y-3 list-decimal pl-6 text-muted-foreground marker:text-primary marker:font-semibold">{children}</ol>;
    },
    li({ children }) {
      return <li className="leading-7 pl-2">{children}</li>;
    },
    blockquote({ children }) {
      return (
        <blockquote className="relative rounded-xl border-l-4 border-primary bg-primary/5 px-6 py-5 my-8 text-foreground/90">
          <span className="absolute top-3 left-3 text-4xl text-primary/20 font-serif leading-none">&ldquo;</span>
          <div className="relative z-10 italic leading-7">{children}</div>
        </blockquote>
      );
    },
    a({ href, children }) {
      const isExternal = href?.startsWith("http");
      return (
        <Link
          href={href ?? "#"}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-primary underline underline-offset-4 font-medium hover:text-primary/80 transition-colors"
        >
          {children}
        </Link>
      );
    },
    table({ children }) {
      return (
        <div className="overflow-x-auto rounded-xl border border-border my-8 shadow-sm">
          <table className="w-full border-collapse text-sm">{children}</table>
        </div>
      );
    },
    thead({ children }) {
      return <thead className="bg-primary/10 text-foreground">{children}</thead>;
    },
    th({ children }) {
      return (
        <th className="px-4 py-3.5 text-left font-semibold border-b-2 border-primary/20 whitespace-nowrap">
          {children}
        </th>
      );
    },
    td({ children }) {
      return <td className="px-4 py-3.5 border-b border-border text-muted-foreground">{children}</td>;
    },
    tr({ children }) {
      return <tr className="even:bg-muted/30 hover:bg-muted/50 transition-colors">{children}</tr>;
    },
    hr() {
      return <Separator className="my-10" />;
    },
  };

  return (
    <>
      <ArticleSchema
        title={article.title}
        description={article.excerpt}
        url={`https://flyfrequentflyer.com/blog/${article.slug}`}
        image={article.featuredImage?.startsWith("http") ? article.featuredImage : undefined}
        publishedAt={article.publishedAt}
        updatedAt={article.updatedAt}
        author={article.author}
        category={category?.name || article.category}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Blog", url: "https://flyfrequentflyer.com/blog" },
          { name: article.title, url: `https://flyfrequentflyer.com/blog/${article.slug}` },
        ]}
      />
      {article.faq && <FAQSchema faqs={article.faq} />}

      <article>
        {/* Header */}
        <section className="relative overflow-hidden py-12 lg:py-20 bg-muted/30">
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <Button asChild variant="ghost" className="mb-6 -ml-3 hover:bg-background/80">
              <Link href="/blog">
                <ArrowLeft className="mr-1 h-4 w-4" /> Back to blog
              </Link>
            </Button>

            {category && (
              <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs font-medium" asChild>
                <Link href={`/blog/category/${category.slug}`}>{category.name}</Link>
              </Badge>
            )}

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
              {article.title}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl leading-relaxed">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2 bg-background/70 rounded-full px-3 py-1.5">
                <User className="h-4 w-4 text-primary" />
                {article.author}
              </span>
              <span className="flex items-center gap-2 bg-background/70 rounded-full px-3 py-1.5">
                <Calendar className="h-4 w-4 text-primary" />
                {new Date(article.publishedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
                {article.updatedAt && article.updatedAt !== article.publishedAt && (
                  <span className="text-xs text-muted-foreground/70">
                    (updated {new Date(article.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })})
                  </span>
                )}
              </span>
              <span className="flex items-center gap-2 bg-background/70 rounded-full px-3 py-1.5">
                <Clock className="h-4 w-4 text-primary" />
                {article.readingTime}
              </span>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        {cover && (
          <section className="pb-8 -mt-6">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
              <div className="relative rounded-2xl overflow-hidden aspect-[21/9] shadow-xl border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cover}
                  alt={article.title}
                  className="object-cover w-full h-full"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
            </div>
          </section>
        )}

        {/* Content */}
        <section className="py-10 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">
              <div className="prose-content prose max-w-none">
                {/* Key Takeaways */}
                {headings.length > 0 && (
                  <div className="not-prose bg-muted/50 border border-border rounded-2xl p-6 mb-10">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <Bookmark className="h-5 w-5 text-primary" />
                      What You Will Learn
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {headings.filter((h) => h.level === 2).slice(0, 6).map((h) => (
                        <li key={h.id} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          <a href={`#${h.id}`} className="hover:text-primary transition-colors">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  rehypePlugins={[rehypeHighlight]}
                  components={markdownComponents}
                >
                  {article.content}
                </ReactMarkdown>

                {/* Traveloka-style CTA */}
                <div className="not-prose my-12 rounded-2xl border-2 border-primary/30 bg-primary/10 p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                        {isWorldCup ? (
                          <>
                            <Plane className="h-5 w-5 text-primary" />
                            Find Cheap Flights to World Cup 2026
                          </>
                        ) : isCreditCard ? (
                          <>
                            <CreditCard className="h-5 w-5 text-primary" />
                            Compare the Best Travel Credit Cards
                          </>
                        ) : (
                          <>
                            <Plane className="h-5 w-5 text-primary" />
                            Find Your Next Cheap Flight
                          </>
                        )}
                      </h3>
                      <p className="text-base text-foreground/80 leading-relaxed">
                        {isWorldCup
                          ? "Search live fares to every host city and lock in the best price before the tournament rush."
                          : isCreditCard
                          ? "Compare welcome bonuses, annual fees, and perks side by side to find the right card."
                          : "Search live fares across hundreds of airlines and catch the next deal before it sells out."}
                      </p>
                    </div>
                    <Button asChild size="lg" className="shrink-0 font-bold tracking-wide shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/30">
                      <Link href={isWorldCup ? "/world-cup-2026" : isCreditCard ? "/credit-cards" : "/flight-deals"}>
                        {isWorldCup ? "Search World Cup Flights" : isCreditCard ? "Compare Cards" : "Search Flight Deals"}
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* FAQ */}
                {article.faq && (
                  <div className="not-prose mt-14">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span className="inline-flex h-8 w-1.5 rounded-full bg-primary" />
                      Frequently Asked Questions
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                      {article.faq.map((faq, index) => (
                        <AccordionItem key={index} value={`faq-${index}`}>
                          <AccordionTrigger className="text-left hover:no-underline py-4">
                            <span className="font-medium">{faq.question}</span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground leading-7 pb-4">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                )}

                {/* Tags */}
                {article.tags.length > 0 && (
                  <div className="not-prose mt-10 flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="px-3 py-1 capitalize">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
                {/* Table of Contents */}
                {headings.length > 0 && (
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      On This Page
                    </h3>
                    <nav className="space-y-2 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin">
                      {headings.map((h) => (
                        <a
                          key={h.id}
                          href={`#${h.id}`}
                          className={`block text-sm text-muted-foreground hover:text-primary transition-colors ${
                            h.level === 3 ? "pl-4 border-l-2 border-border" : "font-medium"
                          }`}
                        >
                          {h.text}
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                {/* Newsletter */}
                <div className="rounded-2xl border border-border bg-muted/40 p-6">
                  <h3 className="font-semibold mb-2">Subscribe to Deal Alerts</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get the best flight deals and miles tips delivered weekly.
                  </p>
                  <NewsletterForm />
                </div>

                {/* Share */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Share2 className="h-4 w-4 text-primary" />
                    Share This Guide
                  </h3>
                  <ShareButtons
                    title={article.title}
                    url={`https://flyfrequentflyer.com/blog/${article.slug}`}
                  />
                </div>

                {related.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-4">Related Posts</h3>
                    <div className="space-y-4">
                      {related.map((relatedArticle) => (
                        <Link
                          key={relatedArticle.id}
                          href={`/blog/${relatedArticle.slug}`}
                          className="block group p-3 -mx-3 rounded-xl hover:bg-muted/50 transition-colors"
                        >
                          <h4 className="font-medium group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                            {relatedArticle.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1.5">{relatedArticle.readingTime}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>
      </article>

      {/* Related Articles Full Width */}
      {related.length > 0 && (
        <section className="py-14 lg:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((relatedArticle) => (
                <ArticleCard key={relatedArticle.id} article={relatedArticle} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
