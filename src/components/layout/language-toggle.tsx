"use client";

import { useLanguage } from "@/lib/i18n/language-context";
import { languageLabels, type Lang } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

const langs: Lang[] = ["en", "sw"];

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center rounded-full border border-card-border bg-card p-0.5 text-xs font-medium">
      {langs.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-label={`Switch to ${languageLabels[l]}`}
          aria-pressed={lang === l}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            lang === l ? "bg-primary text-white" : "text-muted hover:text-foreground"
          )}
        >
          {languageLabels[l]}
        </button>
      ))}
    </div>
  );
}
