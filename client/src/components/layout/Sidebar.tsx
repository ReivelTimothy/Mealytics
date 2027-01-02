
import {
  ChefHat,
  Home,
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  ShoppingBasket,
  Leaf,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

interface SidebarProps {
  onNavigate?: () => void;
  onClose?: () => void;
}

const navigation = [
  {
    label: "Beranda",
    path: "/",
    icon: Home,
  },
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Katalog Menu",
    path: "/catalog",
    icon: BookOpen,
  },
  {
    label: "Meal Planner",
    path: "/planner",
    icon: CalendarDays,
  },
  {
    label: "Daftar Belanja",
    path: "/shopping-list",
    icon: ShoppingBasket,
  },
];

export default function Sidebar({
  onNavigate,
  onClose,
}: SidebarProps) {
  return (
    <aside
      className="
        leather-surface relative flex h-full w-full
        flex-col overflow-hidden rounded-r-hero
        py-6 pl-9 pr-4
      "
    >
      {/* Book spine */}
      <div
        aria-hidden="true"
        className="leather-spine absolute inset-y-0 left-0 w-7"
      />

      {/* Book stitching */}
      <div
        aria-hidden="true"
        className="
          absolute inset-y-4 left-3
          border-l border-dashed border-hero-accent/30
        "
      />

      {/* Binder rings */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-y-28
          left-2 z-10 flex flex-col justify-between
        "
      >
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="
              h-3 w-8 rounded-full
              border-y border-[#9C7942]
              bg-linear-to-b
              from-[#E8CF93] via-[#A67C40]
              to-[#63431F] shadow-md
            "
          />
        ))}
      </div>

      {/* Brand */}
      <div className="relative mb-8 px-2">
        <div className="flex items-center gap-3">
          <ChefHat
            size={32}
            className="shrink-0 text-hero-accent"
          />

          <div>
            <div
              className="
                font-serif text-[26px] font-bold
                leading-none text-hero-text
              "
            >
              Mealytics
            </div>

            <div
              className="
                mt-1 flex items-center gap-1
                text-[10px] text-hero-accent
              "
            >
              <Leaf size={11} />
              Nusantara Recipe Book
            </div>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            aria-label="Tutup buku navigasi"
            onClick={onClose}
            className="
              mt-4 flex min-h-11 items-center
              gap-2 rounded-lg px-2
              text-xs text-hero-text
              transition-colors hover:bg-leather-600
              focus-visible:ring-hero-accent
              focus-visible:ring-offset-leather-700
            "
          >
            <X size={18} />
            Tutup Buku
          </button>
        )}
      </div>

      {/* Parchment navigation */}
      <div
        className="
          parchment-page relative flex min-h-0
          flex-1 flex-col overflow-y-auto
          rounded-panel p-3
        "
      >
        <nav
          aria-label="Navigasi utama"
          className="space-y-1"
        >
          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={onNavigate}
              className={({ isActive }) => `
                relative isolate flex min-h-11
                items-center gap-3 rounded-lg
                px-3 py-3 text-[13.5px] font-semibold
                transition-colors duration-150
                ${
                  isActive
                    ? "text-primary-foreground"
                    : "text-sidebar-text hover:bg-sidebar-hover"
                }
              `}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="
                        brush-active-bg absolute
                        inset-0 -z-10
                      "
                    />
                  )}

                  <Icon
                    size={18}
                    strokeWidth={1.75}
                    className={`
                      shrink-0
                      ${isActive ? "" : "text-sidebar-icon"}
                    `}
                  />

                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Navigation footer */}
        <div className="mt-auto pt-6">
          <div
            className="
              flex items-center gap-2
              border-t border-parchment-400
              px-2 pt-4
            "
          >
            <Leaf
              size={16}
              className="shrink-0 text-primary"
            />

            <span className="text-xs text-muted">
              Rencanakan menu dengan lebih mudah.
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
