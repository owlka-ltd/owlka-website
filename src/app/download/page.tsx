import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PlatformDownloads } from "@/components/PlatformDownloads";
import { PromoVideoFigure } from "@/components/PromoVideo";
import { PROMO_INSTALL } from "@/lib/media";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
// Windows availability + URLs are the single source of truth in @/lib/flags.
// Both desktop builds are code-signed. Windows left beta on 2026-07-31 after it
// was verified on real Windows hardware, so neither build carries a beta label.
// The download buttons themselves live in the PlatformDownloads client
// component so we can auto-highlight the visitor's OS without hiding either one.

export const metadata: Metadata = {
  title: "Download Owlka for Mac and Windows",
  description:
    "Download Owlka for Mac or Windows. The Owlka desktop app runs on your computer, talks to Claude under your own login, and pairs with the Owlka iPhone app.",
  alternates: { canonical: "/download" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: `${SITE_URL}/download`,
    title: "Download Owlka for Mac and Windows",
    description: "Owlka for Mac and Windows.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Download Owlka for Mac and Windows",
    description: "Owlka for Mac and Windows.",
  },
};

export default function DownloadPage() {
  return (
    <>
      <Nav />
      <main className="bg-bg">
        <section className="mx-auto max-w-3xl px-6 pt-16 pb-24 sm:pt-20 sm:pb-32 text-center">
          <p className="text-sm font-medium text-mark uppercase tracking-wider mb-4">
            Download
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight">
            Get Owlka for your Mac or PC.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-text/75 leading-relaxed max-w-2xl mx-auto">
            One installer. Open it, install Owlka, and launch. The app pairs
            with the Owlka app for iPhone or Android over an encrypted middleman so you can
            pick up your work from the sofa. Both builds are code-signed.
          </p>

          <PlatformDownloads />

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <Step
              n="1"
              title="Install Owlka"
              body="Mac: open the .dmg and drag Owlka into Applications. macOS asks once if you trust it. Windows: run the installer and follow the prompts."
            />
            {/* Step 2 describes what the app ACTUALLY does, and the customer
                installs nothing. Owlka runs Anthropic's own Claude Code
                installer itself on every launch (user-level, no sudo), so the
                only thing left for a customer to do is sign in to their own
                Anthropic account. Two earlier errors this copy must not
                regress into: it is Claude Code, NOT the Claude desktop app, and
                there is no "install it yourself" step to walk anyone through. */}
            <Step
              n="2"
              title="Connect to Claude"
              body="Nothing for you to install. Owlka sets up Claude Code on your computer by itself. You just sign in with your own Anthropic account: a page opens in your browser and you paste the code it shows back into Owlka."
            />
            <Step
              n="3"
              title="Pair your phone"
              body="Scan a one-time QR code with the Owlka phone app. One account covers two phones and two computers."
            />
          </div>

          {/* The install walkthrough promo: download, open, sign in to
              Claude, then real work. Sits under the three steps it acts
              out. Click to play, with sound. */}
          <PromoVideoFigure
            clip={PROMO_INSTALL}
            caption="From download to real work in half a minute."
            className="mt-12"
          />

          <div className="mt-16 rounded-card border border-border bg-surface p-6 sm:p-8 text-left">
            <h2 className="text-xl font-semibold tracking-tight">
              What you get
            </h2>
            <ul className="mt-5 space-y-3 text-text/80">
              <Feature>
                A real Claude session running on your computer, under your own
                login.
              </Feature>
              <Feature>
                The Owlka iPhone app, so you can keep working from anywhere.
              </Feature>
              <Feature>
                Persistent cross-session memory that lives on your computer, not on
                ours.
              </Feature>
              <Feature>
                Automated code reviewers that challenge changes before they
                land, at the level of checking you choose.
              </Feature>
              <Feature>
                A hold you control: when Owlka asks, in plain English, the
                command waits on your computer until you answer.
              </Feature>
            </ul>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-3 justify-center text-sm">
            <Link
              href="/security"
              className="text-mark hover:underline underline-offset-4"
            >
              How it stays private
            </Link>
            <span className="hidden sm:inline text-border">·</span>
            <Link
              href="/support"
              className="text-mark hover:underline underline-offset-4"
            >
              Need help?
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-card border border-border bg-surface p-6">
      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-tint-mark text-mark font-semibold text-sm mb-3">
        {n}
      </div>
      <h3 className="font-semibold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm text-text/70 leading-relaxed">{body}</p>
    </div>
  );
}

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 items-start">
      <svg
        viewBox="0 0 16 16"
        className="w-4 h-4 text-mark shrink-0 mt-1"
        fill="none"
        aria-hidden
      >
        <path
          d="M3 8.5l3 3 7-7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{children}</span>
    </li>
  );
}


