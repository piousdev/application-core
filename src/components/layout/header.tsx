/**
 * Header component with navigation
 * Menu drops down from right side, aligned with button group
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  variant?: "default" | "authenticated";
  className?: string;
}

export function Header({ variant = "default", className }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuWidth, setMenuWidth] = useState(0);
  const buttonGroupRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Measure button group width
  useEffect(() => {
    const updateWidth = () => {
      if (buttonGroupRef.current) {
        const width = buttonGroupRef.current.getBoundingClientRect().width;
        setMenuWidth(width);
      }
    };

    // Measure after layout is complete
    const timer = setTimeout(updateWidth, 100);

    // Also measure on window resize
    window.addEventListener("resize", updateWidth);

    // Measure when fonts load
    if (document.fonts) {
      document.fonts.ready.then(updateWidth);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateWidth);
    };
  }, [isMenuOpen]);

  // Close menu when clicking outside
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonGroupRef.current &&
        !buttonGroupRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Header Bar */}
      <header className={cn("fixed top-0 left-0 right-0 z-50", className)}>
        <div className="mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex h-20 items-center justify-between">
            {/* Logo / Brand */}
            <Link href="/" className="flex items-center">
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
                SKYLL
              </h1>
            </Link>

            {/* Right Side Actions */}
            <div
              ref={buttonGroupRef}
              className="relative flex items-center gap-3"
            >
              {/* Theme Toggle - Circular container */}
              <div className="flex items-center justify-center h-11 w-11 rounded-full bg-muted hover:bg-muted/80 transition-colors cursor-pointer">
                <ThemeToggle />
              </div>

              {/* Let's Talk Button */}
              <Button
                asChild
                size="lg"
                className="hidden sm:flex rounded-full bg-foreground text-background hover:bg-foreground/90 px-6 gap-2 items-center"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  LET'S TALK
                  <span className="h-1 w-1 rounded-full bg-current" />
                </Link>
              </Button>

              {/* Menu Toggle Button */}
              <Button
                onClick={toggleMenu}
                variant="ghost"
                size="lg"
                className="rounded-full font-medium bg-muted hover:bg-muted/80 px-6 gap-2"
              >
                {isMenuOpen ? "CLOSE" : "MENU"}
                {isMenuOpen ? (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <circle cx="8" cy="6" r="1.5" />
                    <circle cx="8" cy="10" r="1.5" />
                  </svg>
                ) : (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <circle cx="6" cy="8" r="1.5" />
                    <circle cx="10" cy="8" r="1.5" />
                  </svg>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Dropdown Menu - Positioned on Right, aligned with button group */}
      <div
        ref={menuRef}
        className={cn(
          "fixed top-20 right-6 sm:right-8 lg:right-12 z-50 transition-all duration-300 ease-out",
          isMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none",
        )}
        style={{ width: menuWidth > 0 ? `${menuWidth}px` : "auto" }}
      >
        <div className="space-y-4">
          {/* Card 1: Main Navigation Menu */}
          <div className="rounded-3xl bg-card p-8 shadow-xl">
            <nav className="space-y-3">
              <NavLink
                href="/"
                onClick={() => setIsMenuOpen(false)}
                isActive={pathname === "/"}
              >
                HOME
              </NavLink>
              <NavLink
                href="/overview"
                onClick={() => setIsMenuOpen(false)}
                isActive={pathname === "/overview"}
              >
                OVERVIEW
              </NavLink>
              <NavLink
                href="/services"
                onClick={() => setIsMenuOpen(false)}
                isActive={pathname === "/services"}
              >
                SERVICES
              </NavLink>
              <NavLink
                href="/work"
                onClick={() => setIsMenuOpen(false)}
                isActive={pathname === "/work"}
              >
                WORK
              </NavLink>
            </nav>
          </div>

          {/* Card 2: Newsletter Subscription */}
          <div className="rounded-3xl bg-card p-8 shadow-xl">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-5 leading-tight">
              Subscribe to
              <br />
              our newsletter
            </h3>
            <form className="relative">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-full bg-muted pl-6 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-foreground hover:opacity-70 transition-opacity"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>

          {/* Card 3: Dashboard/Sign In - Context Aware */}
          {variant === "authenticated" ? (
            <Link
              href="/dashboard"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between rounded-3xl bg-foreground text-background p-6 shadow-xl transition-transform hover:scale-[1.02] group"
            >
              <span className="font-display text-2xl font-semibold">
                DASHBOARD
              </span>
              <svg
                className="h-6 w-6 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </Link>
          ) : (
            <Link
              href="/auth/login"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between rounded-3xl bg-foreground text-background p-6 shadow-xl transition-transform hover:scale-[1.02] group"
            >
              <span className="font-display text-2xl font-semibold">
                SIGN IN
              </span>
              <svg
                className="h-6 w-6 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </>
  );
}

/**
 * Navigation Link Component
 */
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  isActive?: boolean;
}

function NavLink({ href, children, onClick, isActive }: NavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group/navlink flex items-center gap-4 font-body text-xl sm:text-2xl font-normal tracking-tight transition-all py-2 -mx-4 px-4 rounded-2xl",
        isActive
          ? "text-foreground cursor-default"
          : "text-foreground hover:text-primary hover:bg-muted/50",
      )}
    >
      {isActive && (
        <span className="h-2 w-2 rounded-full bg-foreground flex-shrink-0" />
      )}
      <span className="flex-1">{children}</span>
      <svg
        className={cn(
          "h-5 w-5 opacity-0 transition-opacity",
          !isActive && "group-hover/navlink:opacity-100",
        )}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </Link>
  );
}
