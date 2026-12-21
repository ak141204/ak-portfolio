"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { isActivePath, navItems } from "@/content/navigation";
import { siteConfig } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenForPath(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = () => setOpenForPath(null);
  const toggleMenu = () => setOpenForPath(open ? null : pathname);
  const desktopItems = navItems.filter((item) => item.href !== "/contact");
  const contactItem = navItems.find((item) => item.href === "/contact");

  return (
    <header
      data-print-hide
      className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur"
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Aditya Kohinoorkar — Home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="grid h-9 w-9 place-items-center rounded-md bg-navy text-xs font-semibold tracking-tight text-white transition-colors group-hover:bg-accent">
            {siteConfig.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-navy xl:inline">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-x-5 lg:flex">
          {desktopItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[13px] font-medium transition-colors ${
                  active ? "text-navy" : "text-muted hover:text-navy"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[3px] h-0.5 rounded-full bg-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {contactItem ? (
          <Link
            href={contactItem.href}
            aria-current={
              isActivePath(pathname, contactItem.href) ? "page" : undefined
            }
            className="hidden rounded-md bg-navy px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-accent lg:inline-flex"
          >
            {contactItem.label}
          </Link>
        ) : null}

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition-colors hover:border-navy lg:hidden"
        >
          {open ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M3 3L15 15M15 3L3 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M2 4.5H16M2 9H16M2 13.5H16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-16 z-40 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <Container className="py-6">
              <nav aria-label="Mobile" className="flex flex-col">
                {navItems.map((item, index) => {
                  const active = isActivePath(pathname, item.href);
                  const isContact = item.href === "/contact";
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between border-b border-line/70 py-4 text-lg font-medium tracking-tight transition-colors ${
                        active ? "text-accent" : "text-navy hover:text-accent"
                      } ${isContact ? "border-b-0" : ""}`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-xs font-normal tracking-[0.18em] text-muted"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-8 rounded-xl border border-line bg-offwhite p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  Incoming · {siteConfig.incoming.timing}
                </p>
                <p className="mt-1.5 font-medium text-navy">
                  {siteConfig.incoming.organisation}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {siteConfig.incoming.opportunity}
                </p>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
