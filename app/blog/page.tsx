import Link from "next/link";
import { Search } from "lucide-react";
import { ArticleCard } from "@/components/shared/article-card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { articles } from "@/lib/data/articles";
import { categories } from "@/lib/data/site";
import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Travel Hacking Blog | Cheap Flights, Miles & Credit Cards",
  description:
    "Read expert travel hacking guides: cheap flight strategies, credit card rewards, airline miles, and destination tips to help you travel more for less.",
  keywords: ["travel hacking blog", "cheap flights blog", "credit card rewards", "airline miles tips"],
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[{ name: "Home", url: "https://flyfrequentflyer.com" }, { name: "Blog", url: "https://flyfrequentflyer.com/blog" }]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">FlyFrequentFlyer Blog</h1>
            <p className="text-lg text-muted-foreground">
              Travel hacking strategies, credit card analysis, destination guides, and curated flight
              deals to help you fly more for less.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <aside className="w-full md:w-64 lg:w-72 shrink-0 space-y-8">
              <div>
                <h2 className="font-semibold mb-3">Search</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search articles..." className="pl-9" />
                </div>
              </div>
              <div>
                <h2 className="font-semibold mb-3">Categories</h2>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" asChild>
                    <Link href="/blog">All</Link>
                  </Badge>
                  {categories.map((cat) => (
                    <Badge key={cat.slug} variant="outline" asChild>
                      <Link href={`/blog/category/${cat.slug}`}>{cat.name}</Link>
                    </Badge>
                  ))}
                </div>
              </div>
            </aside>

            {/* Articles Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
