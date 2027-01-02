
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";

import { useMediaQuery } from "@/hooks/useMediaQuery";

export function useSidebarNavigation() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");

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

  /* Close mobile drawer when switching to desktop */
  useEffect(() => {
    if (isDesktop) {
      drawerRef.current?.close();
      setIsMobileOpen(false);
    }
  }, [isDesktop]);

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
