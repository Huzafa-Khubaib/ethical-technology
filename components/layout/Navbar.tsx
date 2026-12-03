"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { company } from "@/data/company";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type NavItem = (typeof company.nav)[number];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isHome = pathname === "/";
  const lightNav = isHome && !scrolled && !open;

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (open) setOpen(false);
    if (openDropdown) setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        lightNav
          ? "bg-transparent"
          : "border-b border-[var(--card-border)] bg-white/95 shadow-sm backdrop-blur-xl dark:bg-[#0f0e12]/95"
      )}
    >
      <Container className="flex h-[80px] items-center justify-between gap-4">
        <Logo
          variant={lightNav ? "light" : "default"}
          stacked={lightNav}
        />

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {company.nav.map((item) => {
            const children =
              "children" in item ? item.children : undefined;
            if (children) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition",
                      lightNav
                        ? "text-white/95 hover:text-white"
                        : isActive(item)
                          ? "text-purple-600"
                          : "text-ink-800 hover:text-purple-600 dark:text-white/90"
                    )}
                    aria-expanded={openDropdown === item.label}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                  </button>
                  <div
                    className={cn(
                      "absolute left-0 top-full z-50 min-w-[240px] pt-2",
                      openDropdown === item.label ? "block" : "hidden"
                    )}
                  >
                    <div className="rounded-xl border border-[var(--card-border)] bg-white py-2 shadow-soft dark:bg-ink-900">
                      {children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-ink-800 transition hover:bg-purple-50 hover:text-purple-600 dark:text-white/90 dark:hover:bg-white/5"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  lightNav
                    ? "text-white/95 hover:text-white"
                    : isActive(item)
                      ? "text-purple-600"
                      : "text-ink-800 hover:text-purple-600 dark:text-white/90"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className={lightNav ? "border-white/30 bg-white/10 text-white hover:bg-white/20" : undefined} />
          <Button
            href="/contact"
            variant="white"
            size="sm"
            className={cn(
              "hidden sm:inline-flex",
              !lightNav && "border-ink-900 text-ink-900 hover:bg-ink-100"
            )}
          >
            Contact us
          </Button>
          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-lg border xl:hidden",
              lightNav
                ? "border-white/40 text-white"
                : "border-[var(--card-border)]"
            )}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-nav"
        hidden={!open}
        className={cn(
          "border-t border-[var(--card-border)] bg-white dark:bg-[#0f0e12] xl:hidden",
          !open && "hidden"
        )}
      >
        <Container className="flex max-h-[80vh] flex-col gap-1 overflow-y-auto py-4">
          {company.nav.map((item) => {
            const children =
              "children" in item ? item.children : undefined;
            return (
              <div key={item.label} className="border-b border-[var(--card-border)] pb-2">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-semibold"
                >
                  {item.label}
                </Link>
                {children ? (
                  <div className="ml-2 space-y-1 pb-2">
                    {children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-3 py-2 text-sm muted hover:text-purple-600"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
          <Button href="/contact" className="mt-3 w-full">
            Contact us
          </Button>
        </Container>
      </div>
    </header>
  );
}
