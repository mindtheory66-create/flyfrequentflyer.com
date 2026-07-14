import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/shared/article-card";
import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { getArticlesByCategory } from "@/lib/data/articles";
import { categories } from "@/lib/data/site";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }) {
  const category = categories.find((c) => c.slug === params.category);
  if (!category) return { title: "Category Not Found" };
  return createPageMetadata({
    title: `${category.name} Articles | Cheap Flights, Miles & Rewards`,
    description: `Read the latest ${category.name.toLowerCase()} articles. Expert tips on cheap flights, credit card rewards, airline miles, and travel hacking.`,
    keywords: [category.name.toLowerCase(), "cheap flights", "travel hacking", "credit card rewards"],
    path: `/blog/category/${category.slug}`,
  });
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = categories.find((c) => c.slug === params.category);
  if (!category) notFound();

  const categoryArticles = getArticlesByCategory(params.category);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Blog", url: "https://flyfrequentflyer.com/blog" },
          { name: category.name, url: `https://flyfrequentflyer.com/blog/category/${category.slug}` },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link href="/blog">
              <ArrowLeft className="mr-1 h-4 w-4" /> All articles
            </Link>
          </Button>
          <h1 className="text-4xl font-bold tracking-tight">{category.name}</h1>
          <p className="text-muted-foreground mt-2">
            {categoryArticles.length} article{categoryArticles.length !== 1 ? "s" : ""} in this category
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {categoryArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No articles in this category yet.</p>
              <Button asChild className="mt-4">
                <Link href="/blog">Browse all articles</Link>
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
