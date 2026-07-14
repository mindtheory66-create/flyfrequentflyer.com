import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Article, getArticleCover } from "@/lib/data/articles";
import { categories } from "@/lib/data/site";

export function ArticleCard({ article }: { article: Article }) {
  const category = categories.find((c) => c.slug === article.category);
  const cover = getArticleCover(article);

  return (
    <Card className="group flex flex-col h-full overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
      <Link href={`/blog/${article.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-muted">
        {cover ? (
          <Image
            src={cover}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-primary/10 text-primary">
            <Tag className="h-8 w-8" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 mb-3">
          {category && (
            <Badge variant="glow" asChild>
              <Link href={`/blog/category/${category.slug}`}>{category.name}</Link>
            </Badge>
          )}
        </div>
        <Link href={`/blog/${article.slug}`}>
          <h3 className="text-lg font-semibold leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto pt-4 border-t border-border/30">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {new Date(article.publishedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {article.readingTime}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
