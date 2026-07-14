"use client";

import { Mail, MessageCircle } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { profile } from "@/lib/data";
import { useLanguage } from "@/lib/i18n/language-context";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-card-border px-4 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
        <p className="font-display text-lg font-semibold">
          {profile.name}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-card-border transition-colors hover:border-primary/50 hover:text-primary"
          >
            <FaGithub size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-card-border transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Mail size={16} />
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-card-border transition-colors hover:border-primary/50 hover:text-primary"
          >
            <MessageCircle size={16} />
          </a>
        </div>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}. {t.footer.builtWith}
        </p>
      </div>
    </footer>
  );
}
