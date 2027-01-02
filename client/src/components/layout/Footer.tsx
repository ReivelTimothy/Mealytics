
export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-parchment-200">
      <div
        className="
          mx-auto flex max-w-6xl flex-wrap
          items-center justify-between gap-3
          px-4 py-5 sm:px-7 lg:px-10
        "
      >
        <span className="font-serif text-lg font-bold text-primary">
          Mealytics
        </span>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} Mealytics. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
