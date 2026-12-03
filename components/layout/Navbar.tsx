"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { company } from "@/data/company";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

type NavItem = (typeof company.nav)[number];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-[var(--card-border)] bg-[var(--navbar)] px-3 py-2 shadow-lg shadow-[#7C3AED]/10 backdrop-blur-xl sm:px-5",
          scrolled && "shadow-[#7C3AED]/25"
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {company.nav.map((item) => {
            const children = "children" in item ? item.children : undefined;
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
                      "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition",
                      isActive(item)
                        ? "text-foreground"
                        : "text-[var(--muted)] hover:bg-white/10 hover:text-foreground"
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
                    <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-solid)] py-2 shadow-soft backdrop-blur-xl">
                      {children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-foreground transition hover:bg-white/10 hover:text-[#BB9AFF]"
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
                  "rounded-full px-3 py-2 text-sm font-medium transition",
                  isActive(item)
                    ? "bg-white/10 text-foreground"
                    : "text-[var(--muted)] hover:bg-white/10 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button href="/contact" variant="gradient" size="sm" className="hidden sm:inline-flex">
            Contact us
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--card-border)] xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className={cn("mx-auto mt-2 max-w-7xl xl:hidden", !open && "hidden")}
      >
        <div className="flex max-h-[70vh] flex-col gap-1 overflow-y-auto rounded-3xl border border-[var(--card-border)] bg-[var(--card-solid)] p-4 backdrop-blur-xl">
          {company.nav.map((item) => {
            const children = "children" in item ? item.children : undefined;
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
                        className="block rounded-lg px-3 py-2 text-sm text-[var(--muted)] hover:text-foreground"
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
        </div>
      </div>
    </header>
  );
}
