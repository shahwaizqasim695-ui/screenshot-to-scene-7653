import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/book";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-cream/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ "aria-current": "page" }}
              className="rounded-full px-3 py-2 text-sm font-bold text-foreground/80 transition-colors hover:bg-leaf-pale hover:text-primary aria-[current=page]:bg-leaf-pale aria-[current=page]:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/the-book" hash="cover-gallery">
              Get Your Copy <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full overflow-hidden border-b border-primary/10 bg-cream shadow-lift xl:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mx-auto grid max-w-2xl gap-1 px-5 py-5 sm:grid-cols-2">
              {navigation.map((item, index) => (
                <motion.div key={item.to} initial={reduceMotion ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    activeProps={{ "aria-current": "page" }}
                    className="flex min-h-12 items-center justify-between rounded-2xl px-4 py-3 font-display text-lg font-medium text-primary hover:bg-leaf-pale aria-[current=page]:bg-leaf-pale"
                  >
                    {item.label}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
              <Button asChild size="lg" className="mt-3 sm:col-span-2">
                <Link to="/the-book" hash="cover-gallery">Get Your Copy <ArrowUpRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
