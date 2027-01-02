
import { ChefHat, Leaf } from "lucide-react";

export default function BookCover() {
  return (
    <div
      aria-hidden="true"
      className="book-cover leather-surface"
    >
      {/* Book spine */}
      <div className="leather-spine absolute inset-y-0 left-0 w-7" />

      {/* Decorative stitching */}
      <div
        className="
          absolute inset-y-4 left-3
          border-l border-dashed border-hero-accent/40
        "
      />

      {/* Decorative book frame */}
      <div
        className="
          absolute inset-y-5 left-9 right-4
          rounded-lg border border-hero-accent/60
        "
      />

      <div
        className="
          absolute inset-y-7 left-11 right-6
          rounded-md border border-hero-accent/20
        "
      />

      {/* Cover content */}
      <div
        className="
          relative flex h-full flex-col
          items-center justify-center
          pl-9 pr-4 text-center
        "
      >
        <ChefHat
          size={48}
          strokeWidth={1.4}
          className="mb-5 text-hero-accent"
        />

        <span
          className="
            font-serif text-[30px] font-bold
            tracking-tight text-hero-accent
          "
        >
          Mealytics
        </span>

        <div className="my-4 h-px w-20 bg-hero-accent/50" />

        <span
          className="
            text-[11px] font-medium uppercase
            tracking-[0.15em] text-hero-text
          "
        >
          Nusantara
        </span>

        <span className="mt-1 font-serif text-sm text-hero-text">
          Recipe Book
        </span>

        <Leaf
          size={24}
          strokeWidth={1.4}
          className="mt-8 text-hero-accent"
        />
      </div>
    </div>
  );
}
