"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function DocumentLanguage() {
  const searchParams = useSearchParams();
  const japanese = searchParams.get("jp") === "true";

  useEffect(() => {
    document.documentElement.lang = japanese ? "ja" : "vi";
    const skipLink = document.getElementById("skip-link");
    if (skipLink)
      skipLink.textContent = japanese ? "本文へ移動" : "Đến nội dung chính";
  }, [japanese]);

  return null;
}
