"use client";

import { Button } from "@/components/ui/button";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const handleShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // User cancelled or share failed
      }
    }
  };

  const handleCopy = async () => {
    if (typeof navigator !== "undefined") {
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        // Copy failed
      }
    }
  };

  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" className="flex-1" onClick={handleShare}>
        Share
      </Button>
      <Button variant="outline" size="sm" className="flex-1" onClick={handleCopy}>
        Copy Link
      </Button>
    </div>
  );
}
