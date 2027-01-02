
import { Outlet } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";
import BookCover from "./BookCover";
import Footer from "./Footer";

import { useSidebarNavigation } from "./useSidebarNavigation";

export default function AppLayout() {
  const {
    isDesktop,
    isDesktopOpen,
    isMobileOpen,
    drawerRef,
    toggleSidebar,
    closeMobileSidebar,
    handleDrawerClose,
    handleDrawerClick,
  } = useSidebarNavigation();

  return (
    <div className="canvas-warm flex min-h-screen flex-col">
      {/* Shared header */}
      <Header
        isSidebarOpen={
          isDesktop ? isDesktopOpen : isMobileOpen
        }
        sidebarId={
          isDesktop ? "desktop-sidebar" : "mobile-sidebar"
        }
        isMobile={!isDesktop}
        onToggleSidebar={toggleSidebar}
      />

      <div className="flex flex-1">
        {/* Desktop recipe book */}
        <div
          id="desktop-sidebar"
          data-open={isDesktopOpen}
          className="
            desktop-book-slot sticky top-14
            hidden h-[calc(100dvh-3.5rem)]
            shrink-0 lg:block
          "
        >
          <div className="book-surface h-full w-[272px]">
            <div
              inert={!isDesktopOpen}
              className="h-full w-full"
            >
              <Sidebar />
            </div>

            <BookCover />
          </div>
        </div>

        {/* Mobile recipe book */}
        <dialog
          id="mobile-sidebar"
          ref={drawerRef}
          aria-label="Buku navigasi Mealytics"
          onClose={handleDrawerClose}
          onClick={handleDrawerClick}
          className="sidebar-drawer"
        >
          <div className="book-surface h-full w-full">
            <div className="h-full w-full">
              <Sidebar
                onNavigate={closeMobileSidebar}
                onClose={closeMobileSidebar}
              />
            </div>

            <BookCover />
          </div>
        </dialog>

        {/* Main content */}
        <div
          className="
            flex min-h-[calc(100dvh-3.5rem)]
            min-w-0 flex-1 flex-col
          "
        >
          <main
            className="
              mx-auto w-full max-w-6xl flex-1
              px-4 py-6 sm:px-7 lg:px-10 lg:py-8
            "
          >
            <Outlet />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
