import Link from "next/link";
import { company } from "@/data/company";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-auto border-t border-white/10 bg-[#0F0E12]/90 text-white backdrop-blur-xl">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Logo variant="light" stacked />
          <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/70">
            <a href={company.social.facebook} className="hover:text-white">
              Fb.
            </a>
            <span>/</span>
            <a href={company.social.instagram} className="hover:text-white">
              Ig.
            </a>
            <span>/</span>
            <a href={company.social.twitter} className="hover:text-white">
              Tw.
            </a>
            <span>/</span>
            <a href={company.social.linkedin} className="hover:text-white">
              In.
            </a>
          </div>
        </div>

        {company.offices.map((office) => (
          <div key={office.title} className="lg:col-span-2">
            <h2 className="text-sm font-semibold">{office.title}</h2>
            <ul className="mt-3 space-y-1 text-sm text-white/60">
              {office.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:col-span-1">
          <h2 className="text-sm font-semibold">Career</h2>
          <p className="mt-3 text-sm text-white/60">
            Looking for a job opportunity?
          </p>
          <Link
            href="/contact"
            className="mt-2 inline-block text-sm font-semibold text-white underline-offset-2 hover:underline"
          >
            See open positions
          </Link>
        </div>

        <div className="lg:col-span-2">
          <h2 className="text-sm font-semibold">Sign up for the newsletter</h2>
          <form className="mt-4 space-y-3" action="/contact" method="get">
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="h-11 w-full border-b border-white/25 bg-transparent px-0 text-sm text-white placeholder:text-white/40 outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="h-10 rounded-md bg-purple-600 px-5 text-sm font-medium text-white hover:bg-purple-700"
            >
              Sign Up
            </button>
          </form>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright © {year}{" "}
            <Link href="/" className="text-white/70 hover:text-white">
              {company.name}
            </Link>
            . All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
