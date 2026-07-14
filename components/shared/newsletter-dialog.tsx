"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { NewsletterForm } from "./newsletter-form";
import { Sparkles } from "lucide-react";

export function NewsletterDialog({
  variant = "default",
}: {
  variant?: "default" | "outline" | "ghost";
}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={variant} size="sm" className="font-medium rounded-full">
          <Sparkles className="mr-1.5 h-3.5 w-3.5" />
          Subscribe
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-background border border-primary/10">
        <DialogHeader>
          <DialogTitle className="text-primary">Join 50,000+ travel hackers</DialogTitle>
          <DialogDescription>
            Get weekly flight deals, points tips, and credit card alerts delivered to your inbox.
          </DialogDescription>
        </DialogHeader>
        <NewsletterForm />
      </DialogContent>
    </Dialog>
  );
}
