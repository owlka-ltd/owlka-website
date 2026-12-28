import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import {
  PP_GITHUB_URL,
  PP_SUPPORT_EMAIL,
  PP_TESTER_MAILTO,
  formatMb,
  githubLink,
  linkableFile,
  walkthroughVideo,
  type PublishedFile,
} from "@/lib/printerpilot";
import { PP_AVAILABILITY } from "@/lib/printerpilot-availability";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const TITLE = "PrinterPilot: run your 3D printers from your iPhone";
const DESCRIPTION =
  "PrinterPilot runs Klipper and Bambu Lab 3D printers from an iPhone, with a Mac or Windows app that keeps the files and does the slicing. How to get a tester link, the desktop app and the code.";
const SHARE_IMAGE = "/api/og?title=PrinterPilot&subtitle=Run+your+3D+printers+from+your+iPhone";
const TESTFLIGHT_URL = "https://apps.apple.com/app/testflight/id899247664";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/printerpilot" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: `${SITE_URL}/printerpilot`,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_GB",
    images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

const SHOTS = [
  {
    file: "printers",
    alt: "PrinterPilot's printer list: a Bambu Lab H3C mid-print with progress and finish time, and a Sovol SV08 Max and a Bambu Lab A1 marked Ready",
  },
  {
    file: "slice-settings",
    alt: "PrinterPilot's slice settings screen: preset, plate and bed, layer height, walls, infill, supports and brim, above a Slice button",
  },
  {
    file: "layer-preview",
    alt: "PrinterPilot's layer preview of a sliced display stand, stopped at layer 72 of 200, with a layer slider and line types",
  },
  {
    file: "design-part",
    alt: "PrinterPilot's design screen: a headphone holder as a 3D model, with the steps that made it and its variables",
  },
];

const BUTTON =
  "inline-flex items-center justify-center min-h-12 py-2 px-7 rounded-pill bg-mark text-surface text-base font-medium shadow-lg shadow-mark/30 hover:opacity-90 transition-opacity";
const LINK = "text-mark underline underline-offset-4";
const CARD = "rounded-card border border-border bg-surface p-6 sm:p-8";

export default function PrinterPilotPage() {
  const a = PP_AVAILABILITY;
  const github = githubLink(a.githubPublic);
  const video = walkthroughVideo(a.walkthrough);

  return (
    <>
      <Nav downloadHref="#desktop" />
      <main className="bg-bg">
        <article className="mx-auto max-w-3xl px-6 pt-12 pb-24 sm:pt-16 sm:pb-32 text-text/85 leading-relaxed">
          <header>
            <p className="text-sm font-medium text-mark uppercase tracking-wider mb-4">PrinterPilot</p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight text-text">
              Run your 3D printers from your iPhone.
            </h1>
            <p className="mt-6 text-lg">
              An iPhone app controls the printers. An app on your Mac or Windows PC keeps the files and does the slicing.
              It works with Klipper printers that run Moonraker (for example the Snapmaker U1 and Sovol SV08) and with
              Bambu Lab printers.
            </p>
            <p className="mt-4">It is shared as it is. There is no promise of support.</p>
            <p className="mt-4">
              {github
                ? "PrinterPilot is open source."
                : "We are working to make PrinterPilot open source. It will be publicly available by the end of December 2026."}
            </p>
          </header>

          <nav aria-label="On this page" className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Route href="#phone" title="Try it on your phone" body="Join as an iPhone tester." />
            <Route href="#desktop" title="Get the desktop app" body="For Mac or Windows." />
            <Route href="#code" title="Read or build the code" body="On GitHub." />
          </nav>

          {video && (
            <figure className="mt-12">
              <video
                className="w-full rounded-card border border-border bg-surface"
                src={video.src}
                poster={video.poster}
                controls
                playsInline
                preload="none"
                aria-label="A walk-through of PrinterPilot"
              />
              <figcaption className="mt-3 text-center text-sm text-muted">A walk-through of PrinterPilot.</figcaption>
            </figure>
          )}

          <ul className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SHOTS.map((s) => (
              <li key={s.file}>
                <Image
                  src={`/screenshots/printerpilot/${s.file}.webp`}
                  alt={s.alt}
                  width={603}
                  height={1311}
                  sizes="(min-width: 640px) 180px, 45vw"
                  className="w-full h-auto rounded-[18px] border border-border"
                />
              </li>
            ))}
          </ul>

          <Section id="phone" title="Try it on your phone">
            <p>You do not need to be a developer. You will need:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>an iPhone running iOS 26 or later</li>
              <li>
                a Mac with Apple silicon (M1 or newer), or a Windows PC, that you can leave switched on at home
              </li>
              <li>a supported printer: Klipper with Moonraker, or Bambu Lab</li>
            </ul>
            <p>
              Test versions of iPhone apps are handed out through TestFlight, a free app made by Apple. Invitations go out
              once the first public test version has been approved by Apple.
            </p>
            <ol className="space-y-5">
              <Step n="1" title="Ask for a link">
                <p>
                  Email us with your printer model, whether your computer is a Mac or Windows, and the email address you
                  use with Apple. The button writes the email for you.
                </p>
                <p className="mt-3">
                  <a className={BUTTON} href={PP_TESTER_MAILTO}>Ask for a tester link</a>
                </p>
                <p className="mt-3 text-sm text-text/70">
                  If the button does nothing, write to {PP_SUPPORT_EMAIL} with those three details.
                </p>
              </Step>
              <Step n="2" title="Install TestFlight">
                <p>
                  On your iPhone, get{" "}
                  <a className={LINK} href={TESTFLIGHT_URL}>Apple&rsquo;s TestFlight app</a> from the App Store.
                </p>
              </Step>
              <Step n="3" title="Open your invitation">
                <p>
                  When the invitation arrives, open its link on the iPhone. TestFlight opens. Tap to accept, then install
                  PrinterPilot.
                </p>
              </Step>
              <Step n="4" title="Install the desktop app and pair">
                <p>
                  Install the <a className={LINK} href="#desktop">desktop app</a> on your computer and leave it on. With
                  the iPhone on the same Wi-Fi, open PrinterPilot, sign in with Apple and tap Set up when it finds your
                  computer. If it cannot find it, go to Settings in the desktop app, choose Pair a phone, and type the
                  12-character code into the iPhone.
                </p>
              </Step>
            </ol>
          </Section>

          <Section id="desktop" title="Get the desktop app">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Download name="Mac" note="Apple silicon (M1 or newer)" file={linkableFile(a.macHub)} />
              <Download name="Windows" file={linkableFile(a.windowsHub)} />
            </div>
          </Section>

          <Section id="code" title="Read or build the code">
            <div className={CARD}>
              {github ? (
                <p>
                  <a className={`${LINK} break-all font-medium`} href={github}>{github.replace("https://", "")}</a>
                </p>
              ) : (
                <>
                  <p className="font-mono text-sm break-all">{PP_GITHUB_URL.replace("https://", "")}</p>
                  <p className="mt-2">This opens by the end of December. It is not public yet.</p>
                </>
              )}
              <p className="mt-4">
                Licences: AGPL-3.0 for the desktop side, Apache-2.0 for the iPhone app. The libraries inside the design
                tools have their own licences, listed on the{" "}
                <Link className={LINK} href="/printerpilot/source">source and licences page</Link>.
              </p>
            </div>
          </Section>

          <Section id="ai" title="The AI features">
            <p>
              The chat and other AI features run on Claude Code, made by Anthropic. Claude Code has to be installed on
              your computer, and you need your own Claude subscription, which you connect once in the app. Everything
              else works without it.
            </p>
          </Section>

          <Section id="printers" title="Your printer model matters">
            <p>
              Tell us the exact model, not just the brand. A file made for a Bambu Lab H3C may well not work on an A1.
              The app adapts files to your printer.
            </p>
          </Section>

          <footer className="mt-12 border-t border-border pt-6 text-sm text-text/70 space-y-3">
            <p>
              Bambu Lab, Snapmaker, Sovol, Klipper, Moonraker, Apple, iPhone, Mac, TestFlight, Windows, Claude,
              Anthropic and other names belong to their owners. PrinterPilot is not affiliated with or endorsed by any of
              them.
            </p>
            <p>
              <Link className={LINK} href="/printerpilot/source">Source and licences</Link>
              {" · "}
              <Link className={LINK} href="/support">Support</Link>
            </p>
          </footer>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Route({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <a href={href} className="block rounded-card border border-border bg-surface p-5 hover:border-mark transition-colors">
      <span className="block font-semibold text-text">{title}</span>
      <span className="mt-1 block text-sm text-text/70">{body}</span>
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-14 scroll-mt-24 space-y-4">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text">{title}</h2>
      {children}
    </section>
  );
}

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span
        aria-hidden
        className="inline-flex shrink-0 items-center justify-center w-8 h-8 rounded-full bg-tint-mark text-mark font-semibold text-sm"
      >
        {n}
      </span>
      <div className="min-w-0">
        <h3 className="font-semibold text-text">{title}</h3>
        <div className="mt-1">{children}</div>
      </div>
    </li>
  );
}

function Download({ name, note, file }: { name: string; note?: string; file: PublishedFile | null }) {
  return (
    <div className={CARD}>
      <h3 className="font-semibold text-text">{name}</h3>
      {note && <p className="mt-1 text-sm text-text/70">{note}</p>}
      {file ? (
        <>
          <p className="mt-4">
            <a className={BUTTON} href={file.url} download>Download for {name}</a>
          </p>
          <p className="mt-3 text-xs text-muted break-all">
            Version {file.version}, {formatMb(file.sizeBytes)}. SHA-256: <span className="font-mono">{file.sha256}</span>
          </p>
        </>
      ) : (
        <p className="mt-4">Coming by the end of December.</p>
      )}
    </div>
  );
}
