"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import "./StaggeredMenu.css";

export interface StaggeredMenuItem {
  label: string;
  ariaLabel?: string;
  link: string;
}

export interface StaggeredSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: "left" | "right";
  colors?: string[];
  items?: StaggeredMenuItem[];
  desktopItems?: StaggeredMenuItem[];
  socialItems?: StaggeredSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = "right",
  colors = ["#d4a373", "#7a4b26", "#2d5a3a"],
  items = [],
  desktopItems,
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  menuButtonColor = "#fdfaf5",
  openMenuButtonColor = "#d4a373",
  accentColor = "#d4a373",
  changeMenuColorOnOpen = true,
  isFixed = true,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose,
}) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const panelRef = useRef<HTMLElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const topLineRef = useRef<HTMLSpanElement | null>(null);
  const midLineRef = useRef<HTMLSpanElement | null>(null);
  const botLineRef = useRef<HTMLSpanElement | null>(null);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const iconTlRef = useRef<gsap.core.Timeline | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const busyRef = useRef(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const topLine = topLineRef.current;
      const midLine = midLineRef.current;
      const botLine = botLineRef.current;
      if (!panel || !topLine || !midLine || !botLine) return;

      let preLayers: HTMLElement[] = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll<HTMLElement>(".sm-prelayer"));
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === "left" ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
      if (preContainer) {
        gsap.set(preContainer, { xPercent: 0, opacity: 1 });
      }
      gsap.set(topLine, { y: -5, rotate: 0, transformOrigin: "50% 50%" });
      gsap.set(midLine, { y: 0, scaleX: 1, opacity: 1, transformOrigin: "50% 50%" });
      gsap.set(botLine, { y: 5, rotate: 0, transformOrigin: "50% 50%" });
      if (toggleBtnRef.current) {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }

    const itemEls = Array.from(panel.querySelectorAll<HTMLElement>(".sm-panel-itemLabel"));
    const numberEls = Array.from(
      panel.querySelectorAll<HTMLElement>(".sm-panel-list[data-numbering] .sm-panel-item")
    );
    const drawerCard = panel.querySelector<HTMLElement>(".sm-drawer-card");
    const socialTitle = panel.querySelector<HTMLElement>(".sm-socials-title");
    const socialLinks = Array.from(panel.querySelectorAll<HTMLElement>(".sm-socials-link"));

    const offscreen = position === "left" ? -100 : 100;
    const layerStates = layers.map((el) => ({ el, start: offscreen }));
    const panelStart = offscreen;

    if (itemEls.length) {
      gsap.set(itemEls, { yPercent: 140, rotate: 8 });
    }
    if (numberEls.length) {
      gsap.set(numberEls, { "--sm-num-opacity": 0 });
    }
    if (drawerCard) {
      gsap.set(drawerCard, { y: 18, opacity: 0 });
    }
    if (socialTitle) {
      gsap.set(socialTitle, { opacity: 0 });
    }
    if (socialLinks.length) {
      gsap.set(socialLinks, { y: 20, opacity: 0 });
    }

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(
        ls.el,
        { xPercent: ls.start },
        { xPercent: 0, duration: 0.48, ease: "power4.out" },
        i * 0.06
      );
    });
    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.06 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.07 : 0);
    const panelDuration = 0.62;
    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: "power4.out" },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStart = panelInsertTime + panelDuration * 0.15;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: { each: 0.08, from: "start" },
        },
        itemsStart
      );
      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.55,
            ease: "power2.out",
            "--sm-num-opacity": 1,
            stagger: { each: 0.07, from: "start" },
          },
          itemsStart + 0.08
        );
      }
    }

    if (drawerCard) {
      tl.to(
        drawerCard,
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
        panelInsertTime + panelDuration * 0.35
      );
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.42;
      if (socialTitle) {
        tl.to(socialTitle, { opacity: 1, duration: 0.45, ease: "power2.out" }, socialsStart);
      }
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power3.out",
            stagger: { each: 0.07, from: "start" },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: "opacity" });
            },
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback("onComplete", () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all = [...layers, panel];
    closeTweenRef.current?.kill();
    const offscreen = position === "left" ? -100 : 100;
    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.34,
      ease: "power3.in",
      overwrite: "auto",
      onComplete: () => {
        const itemEls = Array.from(panel.querySelectorAll<HTMLElement>(".sm-panel-itemLabel"));
        if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 8 });
        const numberEls = Array.from(
          panel.querySelectorAll<HTMLElement>(".sm-panel-list[data-numbering] .sm-panel-item")
        );
        if (numberEls.length) gsap.set(numberEls, { "--sm-num-opacity": 0 });
        const drawerCard = panel.querySelector<HTMLElement>(".sm-drawer-card");
        if (drawerCard) gsap.set(drawerCard, { y: 18, opacity: 0 });
        const socialTitle = panel.querySelector<HTMLElement>(".sm-socials-title");
        const socialLinks = Array.from(panel.querySelectorAll<HTMLElement>(".sm-socials-link"));
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 20, opacity: 0 });
        busyRef.current = false;
      },
    });
  }, [position]);

  // Morph 3-line Hamburger icon <-> X icon with GSAP
  const animateIcon = useCallback((opening: boolean) => {
    const topLine = topLineRef.current;
    const midLine = midLineRef.current;
    const botLine = botLineRef.current;
    if (!topLine || !midLine || !botLine) return;

    iconTlRef.current?.kill();
    const tl = gsap.timeline({ defaults: { overwrite: "auto" } });

    if (opening) {
      tl.to(midLine, { scaleX: 0, opacity: 0, duration: 0.16, ease: "power2.in" }, 0)
        .to(topLine, { y: 0, rotate: 45, duration: 0.32, ease: "power3.out" }, 0.06)
        .to(botLine, { y: 0, rotate: -45, duration: 0.32, ease: "power3.out" }, 0.06);
    } else {
      tl.to(topLine, { y: -5, rotate: 0, duration: 0.26, ease: "power3.out" }, 0)
        .to(botLine, { y: 5, rotate: 0, duration: 0.26, ease: "power3.out" }, 0)
        .to(midLine, { scaleX: 1, opacity: 1, duration: 0.22, ease: "power2.out" }, 0.1);
    }

    iconTlRef.current = tl;
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, {
          color: targetColor,
          delay: 0.12,
          duration: 0.28,
          ease: "power2.out",
        });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  useEffect(() => {
    if (toggleBtnRef.current) {
      if (changeMenuColorOnOpen) {
        const targetColor = openRef.current ? openMenuButtonColor : menuButtonColor;
        gsap.set(toggleBtnRef.current, { color: targetColor });
      } else {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  const closeMenu = useCallback(() => {
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
      animateColor(false);
    }
  }, [playClose, animateIcon, animateColor, onMenuClose]);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);
    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }
    animateIcon(target);
    animateColor(target);
  }, [playOpen, playClose, animateIcon, animateColor, onMenuOpen, onMenuClose]);

  useEffect(() => {
    if (!closeOnClickAway || !open) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(target)
      ) {
        closeMenu();
      }
    };

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [closeOnClickAway, open, closeMenu]);

  // Close drawer automatically on route change
  useEffect(() => {
    if (openRef.current) {
      closeMenu();
    }
  }, [pathname, closeMenu]);

  const navDesktop = desktopItems ?? items;

  return (
    <div
      className={(className ? className + " " : "") + "staggered-menu-wrapper" + (isFixed ? " fixed-wrapper" : "")}
      style={{ "--sm-accent": accentColor } as React.CSSProperties}
      data-position={position}
      data-open={open || undefined}
    >
      <div className="sm-backdrop" onClick={closeMenu} aria-hidden="true" />

      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {(() => {
          const raw = colors && colors.length ? colors.slice(0, 4) : ["#d4a373", "#7a4b26", "#2d5a3a"];
          const arr = [...raw];
          if (arr.length >= 3) {
            const mid = Math.floor(arr.length / 2);
            arr.splice(mid, 1);
          }
          return arr.map((c, i) => <div key={i} className="sm-prelayer" style={{ background: c }} />);
        })()}
      </div>

      <header className="staggered-menu-header" aria-label="Main navigation header">
        <div className="sm-header-bar">
          <Link href="/" className="sm-logo" aria-label="Malo Malo BBQ Home">
            <img
              src="/malomalo.jpg"
              alt="Malo Malo BBQ logo"
              className="h-9 w-9 rounded-full object-cover border border-gold/55 shadow-sm shrink-0"
            />
            <span className="flex flex-col leading-none">
              <span className="serif text-lg sm:text-xl font-bold italic tracking-tight text-cream">
                Malo Malo <span className="text-gold">BBQ</span>
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/65 mt-0.5">
                24H · Kilimani
              </span>
            </span>
          </Link>

          <nav className="sm-desktop-nav" aria-label="Desktop navigation">
            {navDesktop.map((it) => {
              const active = pathname === it.link;
              return (
                <Link
                  key={it.link}
                  href={it.link}
                  aria-label={it.ariaLabel || it.label}
                  data-active={active ? "true" : undefined}
                  className="sm-desktop-link"
                >
                  {it.label}
                </Link>
              );
            })}
          </nav>

          <div className="sm-actions">
            <Link href="/book" className="sm-book-cta">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-light animate-pulse" />
              Book Table
            </Link>
            <button
              ref={toggleBtnRef}
              className="sm-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span className="sm-icon" aria-hidden="true">
                <span ref={topLineRef} className="sm-icon-line sm-icon-line-top" />
                <span ref={midLineRef} className="sm-icon-line sm-icon-line-mid" />
                <span ref={botLineRef} className="sm-icon-line sm-icon-line-bot" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        aria-hidden={!open}
      >
        <div className="sm-panel-inner">
          <div>
            <p className="sm-panel-kicker">Swahili Wood-Fired Kitchen</p>
            <ul
              className="sm-panel-list"
              role="list"
              data-numbering={displayItemNumbering || undefined}
            >
              {items && items.length ? (
                items.map((it, idx) => {
                  const active = pathname === it.link;
                  return (
                    <li className="sm-panel-itemWrap" key={it.label + idx}>
                      <Link
                        className="sm-panel-item"
                        href={it.link}
                        aria-label={it.ariaLabel || it.label}
                        data-index={idx + 1}
                        data-active={active ? "true" : undefined}
                        onClick={closeMenu}
                      >
                        <span className="sm-panel-itemLabel">{it.label}</span>
                      </Link>
                    </li>
                  );
                })
              ) : (
                <li className="sm-panel-itemWrap" aria-hidden="true">
                  <span className="sm-panel-item">
                    <span className="sm-panel-itemLabel">No items</span>
                  </span>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="sm-drawer-card">
              <div className="flex items-center justify-between text-xs text-ivory/75">
                <span className="inline-flex items-center gap-2 font-semibold text-gold uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Open 24 Hours
                </span>
                <span>Kilimani, Nairobi</span>
              </div>
              <p className="text-xs text-ivory/70 leading-relaxed">
                Wood-fired nyama choma, coconut fish sinia, garden seating &amp; resident cats — day or night.
              </p>
              <div className="flex gap-2 pt-1">
                <Link
                  href="/book"
                  onClick={closeMenu}
                  className="flex-1 text-center py-2.5 rounded-full bg-gold text-espresso text-xs font-bold hover:bg-gold-light transition-colors"
                >
                  Reserve Table
                </Link>
                <a
                  href="tel:+254723207207"
                  className="px-4 py-2.5 rounded-full border border-gold/35 text-cream text-xs font-semibold hover:bg-white/10 transition-colors"
                >
                  Call Us
                </a>
              </div>
            </div>

            {displaySocials && socialItems && socialItems.length > 0 && (
              <div className="sm-socials" aria-label="Social links">
                <h3 className="sm-socials-title">Connect &amp; Order</h3>
                <ul className="sm-socials-list" role="list">
                  {socialItems.map((s, i) => (
                    <li key={s.label + i} className="sm-socials-item">
                      <a
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sm-socials-link"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default StaggeredMenu;
