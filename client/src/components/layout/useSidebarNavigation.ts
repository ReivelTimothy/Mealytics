
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

export function useSidebarNavigation() {
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches
  );

  const [isDesktopOpen, setIsDesktopOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const drawerRef = useRef<HTMLDialogElement>(null);

  function openMobileSidebar() {
    const drawer = drawerRef.current;

    if (drawer && !drawer.open) {
      drawer.showModal();
      setIsMobileOpen(true);
    }
  }

  function closeMobileSidebar() {
    drawerRef.current?.close();
    setIsMobileOpen(false);
  }

  function toggleSidebar() {
    if (isDesktop) {
      setIsDesktopOpen((previous) => !previous);
    } else if (isMobileOpen) {
      closeMobileSidebar();
    } else {
      openMobileSidebar();
    }
  }

  function handleDrawerClose() {
    setIsMobileOpen(false);
  }

  function handleDrawerClick(
    event: MouseEvent<HTMLDialogElement>
  ) {
    if (event.target === event.currentTarget) {
      closeMobileSidebar();
    }
  }

  /* Responsive breakpoint */
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    function handleBreakpoint(event: MediaQueryListEvent) {
      setIsDesktop(event.matches);

      if (event.matches) {
        drawerRef.current?.close();
        setIsMobileOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpoint);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpoint);
    };
  }, []);

  /* Prevent background scrolling */
  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileOpen]);

  return {
    isDesktop,
    isDesktopOpen,
    isMobileOpen,
    drawerRef,
    toggleSidebar,
    closeMobileSidebar,
    handleDrawerClose,
    handleDrawerClick,
  };
}
