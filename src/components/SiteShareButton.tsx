"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function SiteShareButton() {
  const [message, setMessage] = useState("");
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "الاء الحسين | Alaa Alhussain", url });
        setMessage("تمت المشاركة");
      } catch {
        // إلغاء قائمة المشاركة إجراء عادي، ولا ينسخ الرابط من تلقاء نفسه.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("تم نسخ الرابط");
    } catch {
      setMessage("تعذّر نسخ الرابط");
    }
    window.setTimeout(() => setMessage(""), 2200);
  }
  const copied = message === "تم نسخ الرابط";
  return (
    <button className="bio-share" type="button" onClick={share} aria-label={message || "مشاركة رابط الصفحة"} title={message || "مشاركة الصفحة"}>
      {message ? <Check size={19} strokeWidth={1.8} /> : copied ? <Copy size={19} /> : <Share2 size={19} strokeWidth={1.8} />}
    </button>
  );
}
