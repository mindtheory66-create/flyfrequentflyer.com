"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Send } from "lucide-react";

export function NewsletterForm({ inline = false }: { inline?: boolean }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "You're subscribed!");
        setEmail("");
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={inline ? "flex flex-col sm:flex-row gap-2" : "space-y-3"}>
      <div className={inline ? "flex-1" : "space-y-2"}>
        {!inline && <Label htmlFor="newsletter-email">Email address</Label>}
        <Input
          id="newsletter-email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="h-11"
        />
      </div>
      <Button type="submit" disabled={loading} className={inline ? "h-11 px-6" : "w-full h-11"}>
        {loading ? "Subscribing..." : inline ? "Subscribe" : "Get Free Alerts"}
        {!loading && <Send className="ml-2 h-4 w-4" />}
      </Button>
    </form>
  );
}
