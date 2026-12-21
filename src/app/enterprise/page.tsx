import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  PQ_DESKTOP_RELEASED,
  PQ_E2E_LIVE,
  PQ_PHONE_UPDATES_RELEASED,
  PQ_MIN_DESKTOP_VERSION,
  PQ_VERSIONS_CONFIRMED,
  IOS_APP_LOCK_ON_APP_STORE,
  LEDGER_AT_REST_LIVE,
  MAC_TOOLS_V2_LIVE,
} from "@/lib/flags";

const LAST_UPDATED = "2026-12-20";

// Same gate as /security: the post-quantum line shows only when that page's
// post-quantum section does. Keep the wording here in step with /security.
const PQ_SHOW =
  PQ_E2E_LIVE &&
  PQ_VERSIONS_CONFIRMED &&
  !/TBD/i.test(PQ_MIN_DESKTOP_VERSION);

// A short summary for an infosec reviewer. Every row restates something
// /security already says; that page is the source of truth.
const SECURITY_SUMMARY: { label: string; value: string }[] = [
  {
    label: "Messages are end-to-end encrypted",
    value:
      "Messages are sealed on the sending device and opened only on the paired device (Curve25519 key agreement, ChaCha20-Poly1305). The relay, a proxy and Owlka cannot read them. They can see metadata: which devices talked, when, and how much.",
  },
  ...(PQ_SHOW
    ? [
        {
          label: "Post-quantum encryption",
          value: `Owlka ${PQ_MIN_DESKTOP_VERSION} for Mac and Windows ${PQ_DESKTOP_RELEASED ? "switches" : "will switch"} on post-quantum encryption by default. It protects messages once the phone app is also updated: ${PQ_PHONE_UPDATES_RELEASED ? "the iPhone and Android updates that complete it are now available" : "the iPhone and Android updates that complete it are coming next"}. Once a Mac and a phone are both updated, and an iPhone is on iOS 26 or later, message contents between them are sealed with a hybrid of X25519 and ML-KEM-768. Proving who sent a message still uses today's standard methods, not post-quantum ones. Other pairs use the standard encryption above.`,
        },
      ]
    : []),
  {
    label: "Approval and alert notifications",
    value:
      "From Owlka 0.1.246 on Mac and Windows, the text of an approval or alert notification (a headline, the reason, and sometimes the command itself) is sealed end to end once the phone app is updated too (the phone updates are coming next). The relay, Apple and Google then see only a generic notice. Until then a phone gets a generic alert without the details. Older desktop versions still send the short text unsealed.",
  },
  {
    label: "Sensitive actions ask first",
    value: MAC_TOOLS_V2_LIVE
      ? "If Claude tries to read a saved password from the Mac's Keychain, browser passwords or cookies, text messages or a private key file, or to open a bank, broker or payment website in a browser it controls, Owlka asks the user first, in assisted and full auto modes. If it cannot ask, a secret read is refused. These checks catch the usual ways of doing these things, not every conceivable one."
      : "If Claude tries to read a saved password from the Mac's Keychain, browser passwords or cookies, text messages or a private key file, Owlka asks the user first, in assisted and full auto modes. If it cannot ask, the read is refused. These checks catch the usual ways of doing these things, not every conceivable one.",
  },
  ...(LEDGER_AT_REST_LIVE
    ? [
        {
          label: "Waiting messages are encrypted",
          value:
            "A message waiting on the computer to be delivered is stored encrypted, with the key in the computer's own password store. If that store cannot be reached, the message is kept readable rather than lost, and encrypted as soon as it can be.",
        },
      ]
    : []),
  {
    label: "The relay server",
    value:
      "Day-to-day logging in to manage the server works only over a private network, the tools that read diagnostic reports cannot be reached from the internet, and the relay runs under its own restricted account. We do not yet hold SOC 2 or ISO 27001.",
  },
  {
    label: "The phone",
    value: IOS_APP_LOCK_ON_APP_STORE
      ? "Pairing keys stay in the iPhone Keychain on that phone only. The app can be locked with Face ID or the passcode."
      : "Pairing keys stay in the iPhone Keychain on that phone only. A Face ID app lock is in testing and not yet in the App Store version.",
  },
];

export const metadata: Metadata = {
  title: "Network requirements for IT teams",
  description:
    "Allow-list Owlka through a corporate proxy or firewall. The domains, ports, and protocols Owlka needs, plus why it is safe to leave TLS inspection on.",
  alternates: { canonical: "/enterprise" },
  openGraph: {
    type: "article",
    siteName: SITE_NAME,
    url: `${SITE_URL}/enterprise`,
    title: "Network requirements for IT teams",
    description:
      "Allow-list Owlka through a corporate proxy or firewall. Domains, ports, and protocols, plus why TLS inspection is safe to leave on.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Network requirements for IT teams",
    description:
      "Allow-list Owlka through a corporate proxy or firewall. Domains, ports, and protocols.",
  },
};

type Endpoint = {
  domain: string;
  protocol: string;
  port: string;
  purpose: string;
};

const ENDPOINTS: Endpoint[] = [
  {
    domain: "relay.owlka.com",
    protocol: "HTTPS, then WebSocket (wss)",
    port: "443",
    purpose:
      "The live connection between the desktop app and the iPhone app. The desktop and phone each hold an outbound WebSocket open to the relay so messages flow in real time. This is the one endpoint that must allow WebSocket upgrades.",
  },
  {
    domain: "download.owlka.com",
    protocol: "HTTPS",
    port: "443",
    purpose:
      "The signed desktop app downloads and their updates. Only needs to be reachable when someone installs or updates Owlka.",
  },
  {
    domain: "claude.com",
    protocol: "HTTPS",
    port: "443",
    purpose:
      "Signing in to Claude. Owlka runs Anthropic's Claude tools under the user's own account, and the sign-in page is served here. Without this domain the app installs but nobody can log in to Claude, so it is not optional.",
  },
  {
    domain: "claude.ai",
    protocol: "HTTPS",
    port: "443",
    purpose:
      "Anthropic's official installer for the Claude tools, fetched once when Owlka first sets itself up on a machine.",
  },
  {
    domain: "api.anthropic.com",
    protocol: "HTTPS",
    port: "443",
    purpose:
      "Claude itself. Everything your team sends to Claude goes from the desktop straight to Anthropic under your own Anthropic account. This traffic never touches Owlka's servers.",
  },
  {
    domain: "github.com",
    protocol: "HTTPS",
    port: "443",
    purpose:
      "First-run setup only. If the machine has no suitable Python, Owlka downloads a standard prebuilt Python from GitHub. The file itself comes from objects.githubusercontent.com, so allow that host too. Not used again afterwards.",
  },
  {
    domain: "api.elevenlabs.io",
    protocol: "HTTPS",
    port: "443",
    purpose:
      "Only if your team uses the microphone. Owlka's voice features send audio to ElevenLabs using an ElevenLabs key each user supplies. Leave this blocked and voice simply stays unavailable; nothing else is affected.",
  },
];

const COPY_BLOCK = `Please allow the following domains through our proxy/firewall so I can use Owlka:

Required:
  relay.owlka.com               TCP 443   HTTPS + WebSocket (wss), the live connection. Must allow WebSocket upgrades
  download.owlka.com            TCP 443   HTTPS, the signed desktop app downloads and their updates
  claude.com                    TCP 443   HTTPS, signing in to Claude. Without this nobody can log in
  api.anthropic.com             TCP 443   HTTPS, Claude itself, under our own Anthropic account

First-run setup only:
  claude.ai                     TCP 443   HTTPS, Anthropic's official installer for the Claude tools
  github.com                    TCP 443   HTTPS, a prebuilt Python, only if this machine has none
  objects.githubusercontent.com TCP 443   HTTPS, the file host for that download

Only if we use voice:
  api.elevenlabs.io             TCP 443   HTTPS, speech transcription. Block it and voice is simply unavailable

All traffic is on port 443 over HTTPS/WebSocket. TLS inspection can stay enabled:
Owlka's message content is end-to-end encrypted at the application layer, so a
proxy that terminates transport TLS cannot read messages. Owlka
0.1.246 seals the text of approval and alert notifications end to end too once
the phone app is updated (coming next); older versions send that short text unsealed. The domains just
need to be reachable, with WebSocket allowed on relay.owlka.com.`;

export default function EnterprisePage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-bg text-text">
        <div className="mx-auto max-w-3xl px-6 pt-16 pb-24 sm:pt-20 sm:pb-32">
          <header className="mb-10">
            <Link
              href="/"
              className="text-sm text-muted hover:text-text transition-colors"
            >
              &larr; Back to Owlka
            </Link>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight break-words">
              Network requirements for IT teams
            </h1>
            <p className="mt-3 text-muted leading-relaxed">
              Last updated {LAST_UPDATED}. If your network filters traffic
              through a corporate proxy or firewall (Netskope, Zscaler, Palo
              Alto, Cisco Umbrella, and the like), this page lists exactly what
              Owlka needs to work. Everything is on port 443. There is a
              copy-paste block at the bottom you can send straight to whoever
              runs your network.
            </p>
          </header>

          <section id="allow-list" className="mb-14 scroll-mt-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              What to allow-list
            </h2>
            <p className="mt-3 text-muted leading-relaxed">
              Allow these domains outbound on TCP port 443. Owlka itself
              contacts nothing else. If someone connects another service, such
              as Google or Slack, the desktop app also talks to that service
              directly. The only special
              requirement is that <code className="text-text">relay.owlka.com</code>{" "}
              be allowed to open and hold a WebSocket connection.
            </p>

            <dl className="mt-6 rounded-[18px] border border-border bg-surface">
              {ENDPOINTS.map((e, i) => (
                <div
                  key={e.domain}
                  className={`grid gap-2 p-6 sm:grid-cols-[16rem_1fr] sm:gap-8 ${
                    i > 0 ? "border-t border-border" : ""
                  }`}
                >
                  {/* min-w-0 + break-words: domain names are long unbreakable
                      tokens, and without these the grid column refuses to
                      shrink and the row overflows a 320px viewport. */}
                  <dt className="min-w-0">
                    <span className="block font-medium font-mono text-[15px] break-words">
                      {e.domain}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      {e.protocol} · port {e.port}
                    </span>
                  </dt>
                  <dd className="min-w-0 text-muted leading-relaxed break-words">
                    {e.purpose}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-sm text-muted leading-relaxed">
              Protocols in use: HTTPS and WebSocket (wss), both on port 443. No
              other ports, and no UDP.
            </p>
          </section>

          <section id="tls-inspection" className="mb-14 scroll-mt-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              TLS inspection can stay on
            </h2>
            <p className="mt-3 text-muted leading-relaxed">
              Owlka works behind TLS-inspecting (man-in-the-middle) proxies. The
              message content that travels between the desktop app and the iPhone
              app is end-to-end encrypted at the application layer, on top of
              the transport TLS your proxy terminates. So a proxy can decrypt
              and inspect the transport TLS as usual, but it still cannot read
              the message content inside. The same now applies to the
              text of approval and alert notifications: Owlka 0.1.246 seals it end
              to end once the phone app is updated too (coming next), and the
              relay, Apple and Google then see only a generic notice. Until
              then a phone gets a generic alert, and older desktop versions
              still send that short text unsealed, so a proxy that opens TLS
              could read it. You do not need to add an inspection
              bypass for Owlka. The domains simply need to be reachable, and the
              WebSocket upgrade on <code className="text-text">relay.owlka.com</code>{" "}
              needs to be allowed rather than stripped.
            </p>
          </section>

          <section id="privacy" className="mb-14 scroll-mt-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              Why this is safe
            </h2>
            <p className="mt-3 text-muted leading-relaxed">
              Owlka&rsquo;s relay is a blind router. Messages are sealed on the
              sending device and only opened on the paired device that holds the
              key, so the relay, your proxy, and Owlka itself cannot read the
              conversation. They can see metadata (which devices talked, when,
              and how much) and, on older desktop versions, the short
              approval notification text, which is not end-to-end sealed. For the full cryptographic detail, see the{" "}
              <Link
                href="/security"
                className="underline hover:text-text transition-colors"
              >
                security page
              </Link>
              .
            </p>
          </section>

          <section id="security-summary" className="mb-14 scroll-mt-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              For your security team
            </h2>
            <p className="mt-3 text-muted leading-relaxed">
              A short summary of what Owlka protects and what it does not. The
              full detail is on the{" "}
              <Link
                href="/security"
                className="underline hover:text-text transition-colors"
              >
                security page
              </Link>
              .
            </p>
            <dl className="mt-6 rounded-[18px] border border-border bg-surface">
              {SECURITY_SUMMARY.map((row, i) => (
                <div
                  key={row.label}
                  className={`grid gap-2 p-6 sm:grid-cols-[16rem_1fr] sm:gap-8 ${
                    i > 0 ? "border-t border-border" : ""
                  }`}
                >
                  <dt className="min-w-0 font-medium">{row.label}</dt>
                  <dd className="min-w-0 text-muted leading-relaxed break-words">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="copy-paste" className="mb-14 scroll-mt-16">
            <h2 className="text-2xl font-semibold tracking-tight">
              Send this to your IT team
            </h2>
            <p className="mt-3 text-muted leading-relaxed">
              Copy the block below and send it to whoever manages your proxy or
              firewall. It has everything they need.
            </p>
            <pre className="mt-6 overflow-x-auto rounded-[18px] border border-border bg-surface p-6 text-sm leading-relaxed text-text whitespace-pre-wrap break-words">
              {COPY_BLOCK}
            </pre>
          </section>

          <footer className="mt-16 border-t border-border pt-6 text-sm text-muted">
            <p>
              Still blocked after allow-listing these domains? Email{" "}
              <a
                href="mailto:support@owlka.com"
                className="underline hover:text-text transition-colors"
              >
                support@owlka.com
              </a>{" "}
              and we will help your IT team work it out.
            </p>
          </footer>
        </div>
      </main>
      <Footer />
    </>
  );
}
