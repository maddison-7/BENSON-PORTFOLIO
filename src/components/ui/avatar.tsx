import Image from "next/image";
import { profile } from "@/lib/data";

// Set profile.photoUrl once a real photo is added to /public to swap in the image.
export function Avatar({ size = 160 }: { size?: number }) {
  if (profile.photoUrl) {
    return (
      <div
        className="relative shrink-0 overflow-hidden rounded-full border border-card-border shadow-[0_0_40px_-10px_var(--color-primary)]"
        style={{ width: size, height: size }}
      >
        <Image
          src={profile.photoUrl}
          alt={profile.name}
          fill
          sizes={`${size}px`}
          className="object-cover"
          priority
        />
      </div>
    );
  }

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full border border-card-border bg-gradient-to-br from-primary/30 via-secondary/30 to-accent/30 font-display font-bold text-foreground shadow-[0_0_40px_-10px_var(--color-primary)]"
      style={{ width: size, height: size, fontSize: size * 0.32 }}
    >
      {profile.initials}
    </div>
  );
}
