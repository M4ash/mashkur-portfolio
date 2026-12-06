"use client";

import { useEffect, useRef, useState } from "react";
import { navGroups, navItems, profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

const initials = profile.name
  .split(" ")
  .map((part) => part[0])
  .join("")
  .slice(0, 2);

const downloadIcon = (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
  </svg>
);

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Close desktop dropdowns on outside click or Escape.
  useEffect(() => {
    if (!openGroup) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenGroup(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openGroup]);

  const showGroup = (label: string) => {
    clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  const hideGroupSoon = () => {
    closeTimer.current = setTimeout(() => setOpenGroup(null), 150);
  };

  // Lock page scroll and allow Escape to close while the drawer is open.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Close the drawer if the viewport grows to the desktop layout.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => media.matches && setOpen(false);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((section): section is Element => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-xl transition duration-300 ${
          scrolled ? "border-ink/10 bg-paper/80 shadow-[0_8px_30px_rgb(var(--color-ink)/0.06)]" : "border-transparent bg-paper/40"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          <a href="#about" className="group flex items-center gap-3">
            <span className="bg-brand grid h-9 w-9 place-items-center rounded-lg text-sm font-bold text-white">
              {initials}
            </span>
            <span className="leading-tight">
              <span className="block whitespace-nowrap text-[15px] font-semibold text-ink transition duration-300 group-hover:text-ocean">
                {profile.name}
              </span>
              <span className="hidden whitespace-nowrap text-xs text-ink/55 sm:block">{profile.tagline}</span>
            </span>
          </a>

          <div ref={menuRef} className="hidden items-center gap-7 lg:flex">
            {navGroups.map((group) => {
              const isActive = group.items.some((item) => item.href === active);

              if (group.items.length === 1) {
                return (
                  <a
                    key={group.label}
                    href={group.items[0].href}
                    aria-current={isActive ? "true" : undefined}
                    className={desktopLinkClass(isActive)}
                  >
                    {group.label}
                  </a>
                );
              }

              const isOpen = openGroup === group.label;
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => showGroup(group.label)}
                  onMouseLeave={hideGroupSoon}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenGroup(isOpen ? null : group.label)}
                    className={`${desktopLinkClass(isActive || isOpen)} inline-flex items-center gap-1`}
                  >
                    {group.label}
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-3.5 w-3.5 transition duration-200 ${isOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  <div
                    className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition duration-200 ${
                      isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <ul className="w-72 rounded-xl border border-ink/10 bg-surface p-2 shadow-card-hover">
                      {group.items.map((item) => {
                        const isItemActive = active === item.href;
                        return (
                          <li key={item.href}>
                            <a
                              href={item.href}
                              onClick={() => setOpenGroup(null)}
                              aria-current={isItemActive ? "true" : undefined}
                              className={`flex gap-3 rounded-lg px-3 py-2.5 transition duration-150 ${
                                isItemActive ? "bg-ocean/10" : "hover:bg-mist"
                              }`}
                            >
                              <span
                                className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${isItemActive ? "bg-ocean" : "bg-ink/25"}`}
                                aria-hidden="true"
                              />
                              <span>
                                <span className={`block text-sm font-semibold ${isItemActive ? "text-ocean" : "text-ink"}`}>
                                  {item.label}
                                </span>
                                {item.description ? (
                                  <span className="mt-0.5 block text-xs text-ink/55">{item.description}</span>
                                ) : null}
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.cv}
              download
              className="hidden items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink transition duration-200 hover:border-ocean hover:text-ocean sm:inline-flex"
            >
              {downloadIcon}
              Download CV
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-surface text-ink transition duration-300 hover:border-ocean hover:text-ocean lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[70] flex w-[min(20rem,85vw)] flex-col bg-surface shadow-[-20px_0_60px_rgb(0_0_0/0.2)] transition-transform duration-300 ease-out lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="bg-brand px-5 pb-6 pt-5 text-white">
          <div className="flex items-center justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/20 text-sm font-bold">
              {initials}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <p className="mt-4 text-lg font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-white/80">{profile.location}</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navGroups.map((group) =>
              group.items.length === 1 ? (
                <li key={group.label}>
                  <DrawerLink item={group.items[0]} active={active} onNavigate={() => setOpen(false)} />
                </li>
              ) : (
                <li key={group.label} className="pt-2">
                  <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/45">{group.label}</p>
                  <ul className="space-y-1">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <DrawerLink item={item} active={active} onNavigate={() => setOpen(false)} />
                      </li>
                    ))}
                  </ul>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="space-y-2 border-t border-ink/10 p-4">
          <a href={profile.cv} download onClick={() => setOpen(false)} className="btn-primary w-full justify-center">
            {downloadIcon}
            Download CV
          </a>
          <a href={`mailto:${profile.email}`} onClick={() => setOpen(false)} className="btn-outline w-full justify-center">
            Get in touch
          </a>
        </div>
      </aside>
    </>
  );
}

function desktopLinkClass(isActive: boolean) {
  return `relative py-1 text-sm font-medium transition duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-ocean after:transition after:duration-200 ${
    isActive ? "text-ink after:scale-x-100" : "text-ink/60 after:scale-x-0 hover:text-ink"
  }`;
}

function DrawerLink({
  item,
  active,
  onNavigate,
}: {
  item: { label: string; href: string };
  active: string;
  onNavigate: () => void;
}) {
  const isActive = active === item.href;
  return (
    <a
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "true" : undefined}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition duration-200 ${
        isActive ? "bg-ocean/10 text-ocean" : "text-ink/75 hover:bg-mist hover:text-ink"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-ocean" : "bg-ink/25"}`} aria-hidden="true" />
      {item.label}
    </a>
  );
}
