
import {
  BookOpen,
  Book,
  ChefHat,
  CalendarDays,
} from "lucide-react";

import { Link } from "react-router-dom";

interface HeaderProps {
  isSidebarOpen: boolean;
  sidebarId: string;
  isMobile: boolean;
  onToggleSidebar: () => void;
}

export default function Header({
  isSidebarOpen,
  sidebarId,
  isMobile,
  onToggleSidebar,
}: HeaderProps) {
  return (
    <header
      className="
        leather-surface sticky top-0 z-40
        h-14 w-full text-hero-text shadow-md
      "
    >
      <div
        className="
          grid h-full grid-cols-[44px_1fr_44px]
          items-center gap-3 px-3 sm:px-6
        "
      >
        {/* Book toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={
            isSidebarOpen
              ? "Tutup buku navigasi"
              : "Buka buku navigasi"
          }
          aria-expanded={isSidebarOpen}
          aria-controls={sidebarId}
          aria-haspopup={isMobile ? "dialog" : undefined}
          title={
            isSidebarOpen
              ? "Tutup buku navigasi"
              : "Buka buku navigasi"
          }
          className="
            flex h-11 w-11 items-center
            justify-center rounded-lg
            text-hero-accent transition-colors
            hover:bg-leather-600
            focus-visible:ring-hero-accent
            focus-visible:ring-offset-leather-700
          "
        >
          {isSidebarOpen ? (
            <BookOpen size={23} strokeWidth={1.8} />
          ) : (
            <Book size={23} strokeWidth={1.8} />
          )}
        </button>

        {/* Brand */}
        <Link
          to="/"
          className="
            flex items-center justify-center gap-2
            focus-visible:ring-hero-accent
            focus-visible:ring-offset-leather-700
          "
        >
          <ChefHat
            size={22}
            className="text-hero-accent"
          />

          <span
            className="
              font-serif text-xl font-bold
              tracking-tight sm:text-2xl
            "
          >
            Mealytics
          </span>
        </Link>

        {/* Planner shortcut */}
        <Link
          to="/planner"
          aria-label="Buka Meal Planner"
          title="Meal Planner"
          className="
            flex h-11 w-11 items-center
            justify-center rounded-lg
            text-hero-accent transition-colors
            hover:bg-leather-600
            focus-visible:ring-hero-accent
            focus-visible:ring-offset-leather-700
          "
        >
          <CalendarDays size={21} strokeWidth={1.8} />
        </Link>
      </div>
    </header>
  );
}
