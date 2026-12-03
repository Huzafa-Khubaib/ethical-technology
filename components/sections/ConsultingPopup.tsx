"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "et-consulting-popup-dismissed";

export function ConsultingPopup() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      /* ignore */
    }

    const timer = window.setTimeout(() => setOpen(true), 4500);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-900/45 p-4 backdrop-blur-[2px]"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consulting-popup-title"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl dark:bg-[var(--card)] sm:p-8"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={dismiss}
              className="absolute right-3 top-3 rounded-full p-2 text-ink-500 transition hover:bg-ink-100 hover:text-ink-900 dark:hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative mx-auto mb-5 h-40 w-full max-w-[260px]">
              <Image
                src="/pro/people-tech.webp"
                alt=""
                fill
                className="object-contain"
                sizes="260px"
              />
            </div>

            <h2
              id="consulting-popup-title"
              className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white"
            >
              Want Free Consulting?
            </h2>
            <p className="muted mt-3 text-sm leading-relaxed">
              Sign up and talk to an expert for your software development needs
              right away!
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                onClick={dismiss}
                className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-purple-800 px-6 text-sm font-medium text-white transition hover:brightness-110"
              >
                Get free consulting
              </Link>
              <button
                type="button"
                onClick={dismiss}
                className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--card-border)] px-6 text-sm font-medium text-ink-800 transition hover:border-purple-600 hover:text-purple-600 dark:text-white"
              >
                Maybe later
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
