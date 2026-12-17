"use client";

import React from "react";
import type { InquiryTopic } from "@/config/church";

interface InquiryCtaButtonProps {
  topic: InquiryTopic;
  targetId?: string;
  className?: string;
  children: React.ReactNode;
  onClickAfter?: () => void;
}

export function InquiryCtaButton({
  topic,
  targetId = "contact",
  className = "",
  children,
  onClickAfter,
}: InquiryCtaButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent<InquiryTopic>("select-inquiry-topic", { detail: topic })
    );
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${targetId}`);
    }
    onClickAfter?.();
  };

  return (
    <a href={`#${targetId}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
