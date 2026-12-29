import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import {
  COMPANY_NAME,
  COMPANY_NUMBER,
  COMPANY_JURISDICTION,
  REGISTERED_OFFICE,
} from "@/lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Owlka handles your data. Plain English. Last updated 2026-12-29.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="bg-bg">
        <article className="mx-auto max-w-3xl px-6 pt-16 pb-24 sm:pt-20 sm:pb-32">
          <header className="mb-12">
            <p className="text-sm font-medium text-mark uppercase tracking-wider mb-4">
              Legal
            </p>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-muted">Last updated 2026-12-29</p>
          </header>

          <div className="prose prose-neutral max-w-none text-text/85 leading-relaxed space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mt-0 mb-4">
                The short version
              </h2>
              <p>
                Owlka is a desktop app for your Mac or Windows PC and a
                companion app for your iPhone. Your conversations, code, and
                memory live on your own desktop. The two apps talk through an
                encrypted relay that
                we cannot read. We do not sell your data, and we share it only as
                this policy describes. We do not
                run advertising trackers. We do not use anything you build to
                train any model.
              </p>
              <p className="mt-4">
                Owlka wraps your own Claude subscription on your desktop. Owlka
                does not resell Anthropic. You bring your own Claude Pro or Max
                subscription, and your desktop talks to Anthropic directly
                under your own login. We never see the Claude
                traffic between your computer and Anthropic.
                Some of your content can reach us in a
                computer&rsquo;s diagnostic log, described
                below.
              </p>
              <p className="mt-4">
                To keep your account and to send you notifications, we do hold
                a small amount of account data on our server when you choose to
                sign in with Apple: your name and email. The detail is below.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                What Owlka collects
              </h2>
              <p>
                We try to collect as little as possible. The full list is:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Your name and email, if you sign in with Apple.</strong>{" "}
                  Signing in is optional. You can use Owlka by tapping
                  &ldquo;Not now&rdquo; and pairing a computer without an account.
                  If you do sign in with Apple, Apple gives us your name and
                  email, and we store them on our relay server so we can keep
                  your account, route push notifications to your devices, and
                  let you manage or delete the account. This is linked to your
                  account identity. It is not used for advertising and is never
                  sold or shared for marketing.
                </li>
                <li>
                  <strong>Device identifiers for pairing.</strong> When Owlka is
                  set up on a device, it makes a random identifier and a public
                  key for that device. We use these to route encrypted packets
                  to the right device. They are random and are not derived from
                  your name or your Apple ID. If you sign in, we store them with
                  your account, so they can be linked to you.
                </li>
                <li>
                  <strong>Usage analytics. On by default, in every version of
                  the app.</strong> Owlka can record which screens and features
                  you use (for example that the chat screen was opened) and how
                  far you got through setting the app up (for example that
                  sign-in or pairing with your computer worked, or that it did
                  not and the kind of problem, such as an expired pairing code).
                  Each event is tagged with a random per-install identifier,
                  your account, the kind of phone and the app version, so we can
                  see which parts of the app people actually use and where
                  setting it up goes wrong. These events never contain your
                  messages, your files, your commands, your pairing codes or
                  anything you type, only fixed screen, feature and step names.
                  The first time
                  you open the app we show a notice telling you this is on, with
                  a one-tap off switch. You can change it at any time under More,
                  then Account, and we keep these events for
                  90 days.
                </li>
                <li>
                  <strong>Connection health from the desktop app. On by
                  default.</strong>{" "}
                  The Owlka app on your Mac or Windows PC
                  sends our relay a small health report when it starts, when
                  its connection to the relay connects, drops or fails, after
                  the computer wakes from sleep, and otherwise every 30 minutes.
                  Each report contains only: the Owlka version; whether the
                  computer is a Mac or a Windows PC, and its operating system
                  version; whether it is connected to the relay; the kind of
                  the last connection problem (refused by the relay, connection
                  dropped, or could not connect); when the computer last woke
                  from sleep; whether an update started but Owlka came back on
                  the old version; when Owlka has just updated itself, the
                  version it updated from and whether Owlka restarted itself
                  to apply the update or you restarted it; and the time of the
                  report. It is linked to
                  that computer&rsquo;s device identifier and your account, so
                  we can see when a computer cannot be reached from your phone
                  and help fix it. It never includes your messages, prompts,
                  files, file names, folder paths, tab names, email address,
                  keys, or anything you type. While the computer is offline,
                  reports wait on the computer (at most 24, none older than 7
                  days) and are sent when it reconnects. We keep them for up to
                  30 days, and we rely on our legitimate interest in keeping
                  your connection working. You can turn it off at any time in
                  the desktop app under More, then Account, &ldquo;Share
                  connection health&rdquo;; turning it off also deletes any
                  reports still waiting to be sent.
                </li>
                <li>
                  <strong>Crash and diagnostic reports, opt-in and off by
                  default.</strong>{" "}
                  If you turn on &ldquo;Share
                  diagnostics&rdquo; in Settings, Owlka will upload crash and
                  hang reports and a redacted debug log to our relay so we can
                  fix bugs. This is off unless you switch it on. Separately, so
                  we can help when you report a specific problem, our support
                  team can ask for a one-off copy of your redacted debug log.
                  The released phone apps send it only while &ldquo;Share
                  diagnostics&rdquo; is on; test versions of the phone apps send
                  it either way. The Mac and Windows app sends it when we ask,
                  even if the setting is off. On a phone,
                  message content is scrubbed from the log by
                  the operating system&rsquo;s logging privacy
                  rules. On a computer, the app removes other
                  programs&rsquo; output and keeps its own
                  status lines and crash details, but those
                  status lines are not fully scrubbed. The
                  phone log never contains your message text,
                  file contents, or tool output. The
                  computer&rsquo;s status lines can sometimes
                  include your content, such as a message the
                  app could not save, a line from
                  Claude&rsquo;s reply, a suggested tab title
                  or the text of an approval. You can see and
                  control the diagnostics setting in
                  Settings.
                </li>
                <li>
                  <strong>Connection metadata.</strong> Our encrypted relay
                  records connection metadata so we can keep the service
                  running and measure load on it. The relay cannot decrypt
                  sealed packets. Message contents, file contents, tool
                  arguments, and tool output are end-to-end
                  encrypted between your devices, so the relay
                  cannot see them. What we record is: the
                  public-key identifiers
                  of the devices currently connecting (keys each device made for
                  itself when Owlka was set up; they do not contain your name or
                  your Apple ID, but if you sign in they are linked to your
                  account, so this data can be linked to you), the IP address of
                  each connection, the app version and build, the operating
                  system and its version, the device model, the network type
                  (such as Wi-Fi or mobile), a random per-install identifier
                  from computers, the byte size of each sealed packet, and the
                  timing of packets. We use this for
                  service reliability, load measurement, and abuse detection.
                </li>
                <li>
                  <strong>Support correspondence.</strong> If you contact us
                  through the in-app support form or email support@owlka.com, we
                  keep that thread, including your name, email, and any logs you
                  choose to attach, so we can help you.
                </li>
                <li>
                  <strong>Payment details: none.</strong> Owlka is provided at
                  no charge, so we collect no payment information of any kind.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                What Owlka does not collect
              </h2>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Message content.</strong>{" "} Every message between your
                  phone and your desktop is end-to-end encrypted with keys that
                  only your devices hold. The relay carries
                  sealed bytes. The relay cannot read them. A
                  computer&rsquo;s diagnostic log, described
                  above, can sometimes include some of this
                  content.
                </li>
                <li>
                  <strong>Speech audio.</strong>{" "}
                  Owlka does not transcribe
                  speech on your device. If you use Owlka&rsquo;s microphone
                  button, the recording is sent to ElevenLabs and transcribed
                  there. This is possible only once you have added your own
                  ElevenLabs API key on your desktop; with no key the button is
                  greyed out and your microphone is never opened. From the
                  iPhone app the recording travels end-to-end encrypted to your
                  own paired computer, which passes it to ElevenLabs using your key;
                  from the desktop app it goes straight to ElevenLabs. When
                  Owlka speaks a reply aloud, the text of that reply is sent to
                  ElevenLabs as well. Our relay cannot read any of it and Owlka
                  never receives the recording or the transcript. ElevenLabs
                  acts as a processor reached by your own machine with your own
                  key, under its own terms.
                </li>
                <li>
                  <strong>Location.</strong> Owlka never accesses your location.
                  The app contains no location code and asks for no location
                  permission, so there is nothing to collect, send, or store.
                </li>
                <li>
                  <strong>Your Anthropic login.</strong>{" "}
                  Owlka never sees,
                  copies, or stores your Claude login. It lives where the
                  Claude desktop tools put it on your machine, under your
                  operating system&rsquo;s user permissions.
                </li>
                <li>
                  <strong>Your code, files, or project memory.</strong>{" "} All of
                  that lives on your own desktop. We do not
                  copy it to a server, apart from what a
                  computer&rsquo;s diagnostic log, described
                  above, can sometimes include.
                </li>
                <li>
                  <strong>Third-party advertising or tracking pixels.</strong>{" "}
                  Owlka runs none. We do not use third-party analytics that
                  identify you personally, and we do not track you across other
                  apps or websites.
                </li>
              </ul>
            </section>

            <section id="ai-services">
              <h2 className="text-2xl font-semibold mb-4">
                Data shared with AI services
              </h2>
              <p>
                Owlka works by passing what you write to an AI. Before the
                iPhone app sends your messages to Anthropic, it asks your
                permission, and you can withdraw that permission at any time
                under More, then Sharing with Anthropic. This is exactly what is
                shared, who receives it, and when.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Anthropic (Claude).</strong> Every time you send a
                  message, Anthropic receives the message you typed, any photos
                  or files you attached, and what Claude reads or produces on
                  your computer while it works on your request. That includes
                  the contents of files it opens, the output of commands it
                  runs, and anything it reads from services you have connected.
                  It is sent from your own computer, by Claude Code, under
                  whichever of your connected Anthropic accounts is active. If
                  you connect more than one Anthropic account and choose Auto,
                  Owlka switches to another of your own accounts when one reaches
                  its usage limit. It does not pass through Owlka in a form we
                  can read.
                </li>
                <li>
                  <strong>OpenAI, Google AI and Perplexity.</strong> Only if you
                  choose to add your own API key for one of them. If you add it
                  in the iPhone app, the app asks your permission first. If you
                  add it in the Owlka desktop app, adding the key is how you turn
                  that service on. When Claude asks that provider for a
                  second opinion, it receives the question or proposed action
                  Claude writes. It is sent from your own computer using your
                  own key.
                </li>
                <li>
                  <strong>ElevenLabs.</strong> Only if you choose to add your own
                  ElevenLabs API key, in the iPhone app or the Owlka desktop
                  app. When you use Live voice, it receives
                  your recording and the text of the reply to be spoken, sent
                  from your own computer using your own key.
                </li>
              </ul>
              <p className="mt-4">
                Owlka does not use any of this to train models or for
                advertising, and we do not sell it. Each provider handles what it
                receives under its own privacy policy and your own agreement with
                it:{" "}
                <a href="https://www.anthropic.com/legal/privacy" className="underline">Anthropic</a>,{" "}
                <a href="https://openai.com/policies/privacy-policy" className="underline">OpenAI</a>,{" "}
                <a href="https://policies.google.com/privacy" className="underline">Google</a>,{" "}
                <a href="https://www.perplexity.ai/hub/legal/privacy-policy" className="underline">Perplexity</a>{" "}
                and{" "}
                <a href="https://elevenlabs.io/privacy-policy" className="underline">ElevenLabs</a>.
                We only support established providers whose published privacy
                commitments protect your personal data to a standard equal to
                this policy.
              </p>
            </section>

            <section id="connected-services">
              <h2 className="text-2xl font-semibold mb-4">
                Services you connect
              </h2>
              <p>
                You can connect your own accounts with other services so Claude
                can work with them for you. Nothing is connected unless you do
                it, and you can disconnect any service at any time. When you
                connect one, the app tells you what Claude can do there. Claude
                reads from and acts in a connected service only through the
                access you granted, and only when your conversation calls for
                it. Anything Claude reads from a connected service becomes part
                of your conversation, which is sent to Anthropic as described
                above. Sign-in details for these services are kept on your own
                computer, not on our servers.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>
                    <strong>Google (Gmail, Calendar, Drive).</strong> Claude can read email, calendar events and files, and can send email and create drafts, manage email labels, create, change or delete calendar events, and respond to invitations.
                  </li>
                  <li>
                    <strong>Microsoft 365 (Outlook, Calendar, OneDrive).</strong> Claude can read email, calendar events and files, and can send email and create calendar events.
                  </li>
                  <li>
                    <strong>GitHub.</strong> Claude can read repositories, issues, pull requests and code, and can create issues and comment on pull requests.
                  </li>
                  <li>
                    <strong>Slack.</strong> Claude can read channels, threads, messages and members, and can send messages, drafts and reactions.
                  </li>
                  <li>
                    <strong>Trello.</strong> Claude can read boards, lists and cards, and can create and move cards, add comments.
                  </li>
                  <li>
                    <strong>Atlassian (Jira, Confluence).</strong> Claude can read issues and pages, and can create and update issues, add comments, create pages.
                  </li>
                  <li>
                    <strong>Notion, Linear, Asana, Airtable, ClickUp, Todoist, monday.com.</strong> Claude can read pages, databases, projects, tasks and records, and can create and update pages, tasks, items and records, add comments.
                  </li>
                  <li>
                    <strong>Figma, Miro.</strong> Claude can read design files, boards and comments, and can add comments, create boards and board items.
                  </li>
                  <li>
                    <strong>Calendly, Zoom.</strong> Claude can read event types, bookings, meetings and recordings, and can create or cancel bookings and booking links, create or change meetings.
                  </li>
                  <li>
                    <strong>WordPress.com.</strong> Claude can read sites, posts and comments, and can create drafts, update posts, reply to comments.
                  </li>
                  <li>
                    <strong>Box, Dropbox.</strong> Claude can read folders and files, and can create folders and text files, add comments, create shared links.
                  </li>
                  <li>
                    <strong>DocuSign.</strong> Claude can read envelopes and templates, and can send reminders.
                  </li>
                  <li>
                    <strong>HubSpot, Zendesk Support, Intercom, Mailchimp.</strong> Claude can read contacts, records, tickets, conversations, audiences and campaigns, and can create and update records, tickets, contacts and members, add notes and comments, and reply to conversations.
                  </li>
                  <li>
                    <strong>Stripe, Xero.</strong> Claude can read balances, customers, payments, invoices, contacts and reports, and can add notes, create contacts and create draft invoices.
                  </li>
                  <li>
                    <strong>Sentry, Vercel, Cloudflare, Supabase.</strong> Claude can read projects, issues, deployments, domains, DNS records and database tables, and can update issues, add comments, redeploy, change DNS records, purge cache, run database queries.
                  </li>
                  <li>
                    <strong>Typeform.</strong> Claude can read forms and responses, and can rename forms.
                  </li>
                  <li>
                    <strong>Discord, Telegram, WhatsApp.</strong> Claude can read chats, channels and messages, and can send messages, replies and files.
                  </li>
                  <li>
                    <strong>Bluesky, Mastodon, LinkedIn, Threads, Facebook and Instagram, Pinterest, YouTube, TikTok.</strong> Claude can read your profile, posts, comments and statistics, and can publish posts, photos, replies and comments, and update video details.
                  </li>
                  <li>
                    <strong>Wix, Webflow.</strong> Claude can read your sites, pages, CMS content, forms and site data such as store, bookings and blog, and can create and change sites, pages and content, upload images, invite people to your Webflow site or workspace, and publish your site and its content.
                  </li>
                  <li>
                    <strong>Netlify.</strong> Claude can read your sites, deploys, forms, environment variables, request logs and team details, and can create sites, deploy and publish them, and change site settings, access controls, forms, form submissions, extensions and environment variables.
                  </li>
                  <li>
                    <strong>Neon.</strong> Claude can read your projects, branches, databases and the data in them, and can create, change and delete projects, branches, databases and storage, and run database queries that change data.
                  </li>
                  <li>
                    <strong>PostHog.</strong> Claude can read your product analytics, events, people, dashboards, feature flags, experiments, surveys and errors, and can create and change dashboards, insights, feature flags, experiments, surveys and workflows, create and send broadcasts and ticket replies, launch surveys, send scheduled reports, run and publish workflows that send messages, send data to the destinations you connect, and publish canvases.
                  </li>
                  <li>
                    <strong>Zapier.</strong> Claude can read the actions and connected accounts you set up in Zapier and run them, which reads from and writes to those other apps, including sending messages or emails if you enabled actions that do.
                  </li>
                  <li>
                    <strong>Attio, Close.</strong> Claude can read records, leads, contacts, opportunities, lists, notes, tasks, emails, calls and meeting notes, and can create and update records, notes and tasks and add comments in Attio, create, update and delete leads, contacts, opportunities, notes and tasks in Close, save email drafts in Close, and schedule calls in Close, including calls made by a Close voice agent.
                  </li>
                  <li>
                    <strong>Granola, Fireflies.</strong> Claude can read your meeting notes, summaries and transcripts, and, in Fireflies, can rename, move and share meetings and create soundbites.
                  </li>
                  <li>
                    <strong>Jam.</strong> Claude can read your bug reports with their logs, network requests, screenshots and video, and can comment on, update, organise and delete them, and create recording links.
                  </li>
                  <li>
                    <strong>Egnyte.</strong>{" "}
                    Claude can read your folders, files and
                    comments, and ask Egnyte&rsquo;s own AI
                    assistant about them, and can upload
                    files, create folders, add comments and
                    file details, and create share links.
                  </li>
                  <li>
                    <strong>Your own service (Add your own).</strong> Claude can read whatever that service offers, and can do whatever that service allows, on your behalf.
                  </li>
              </ul>
              <p className="mt-4">
                When you add your own service, the app asks you to confirm
                before anything is connected. Each service handles what Claude
                sends it under that service&rsquo;s own privacy policy and your
                own account with it. We only support established services whose
                published privacy commitments protect your personal data to a
                standard equal to this policy, and a service you add yourself is
                one you have chosen.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Per-pair partitioning
              </h2>
              <p>
                Owlka is built around the idea that one desktop can pair with
                many phones, and one phone can pair with many desktops. A
                household desktop might be paired with two people&rsquo;s
                phones. One person&rsquo;s phone might be paired with both a
                home desktop and a work laptop. Each phone-and-desktop pair is
                a separate boundary.
              </p>
              <p className="mt-4">
                What Owlka keeps per pair: your Owlka memory, the accounts you
                connect through Owlka and the credentials for them, and the
                per-pair settings and skills Owlka stores itself. Each of those
                is filed under the pair it belongs to. The first person&rsquo;s
                phone sees their own memory and their own connected accounts.
                The second person&rsquo;s phone sees theirs. Switching active
                desktops on the phone switches that context to the pair you
                switched to.
              </p>
              <p className="mt-4">
                Two limits on that, stated plainly because they are how the
                software actually behaves today.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Anything that is simply a file on the desktop is
                  shared by everyone who uses that desktop.</strong>{" "}
                  Claude runs
                  on your computer as your computer&rsquo;s user. Your projects,
                  your code, your Claude configuration, and Claude&rsquo;s own
                  memory and skills are ordinary files under your operating
                  system account, so every pair on that machine reaches the same
                  ones. Owlka partitions the records Owlka keeps. It does not,
                  and cannot, partition your hard disk. If two people share a
                  desktop, treat that desktop as shared.
                </li>
                <li>
                  <strong>If Owlka cannot work out which pair a session belongs
                  to, it falls back to a shared default rather than
                  stopping.</strong> In that case the session reads and writes a
                  single default memory store instead of a pair-specific one, so
                  a session that lost its pair identity can see memory written
                  by another session that also lost its pair identity on the same
                  desktop. It fails open, not closed. We chose availability over
                  isolation there, and you should know it.
                </li>
              </ul>
              <p className="mt-4">
                There is no cross-pair sharing control. Owlka has no setting that
                lets a desktop owner grant one pair access to another
                pair&rsquo;s memory or connected accounts, and no such feature
                ships today.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Who else is involved
              </h2>
              <p>
                Owlka relies on a small number of named providers to deliver
                the product. Each one sees only the slice of data its job
                requires.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>
                  <strong>Apple.</strong> Apple distributes the iPhone app and
                  provides Sign in with Apple. When you sign in, Apple confirms
                  your identity and passes us your name and email. Apple also
                  delivers our push notifications.
                </li>
                <li>
                  <strong>Cloudflare.</strong> Cloudflare serves our download host,
                  download.owlka.com, which your desktop checks for updates. It
                  sees the IP address and timing of those downloads. It is not
                  in front of the relay.
                </li>
                <li>
                  <strong>Our relay host, Hetzner.</strong> A single small
                  server rented from Hetzner Online GmbH in Nuremberg, Germany.
                  It shuttles sealed packets between phones and desktops and
                  stores the account data described above (name, email, device
                  tokens, session tokens). It cannot read packet contents.
                </li>
                <li>
                  <strong>ElevenLabs.</strong>{" "}
                  Only if you have added your own
                  ElevenLabs API key on your desktop. Your desktop then uses
                  ElevenLabs to transcribe what you say and to speak replies
                  aloud; the key stays on your desktop. Your audio reaches
                  ElevenLabs via your own machine and your own account, not via
                  Owlka&rsquo;s servers.
                </li>
                <li>
                  <strong>Vercel.</strong> Vercel hosts owlka.com. It logs
                  standard request metadata for the public pages.
                </li>
                <li>
                  <strong>Your chosen Claude subscription.</strong> Your desktop
                  talks to Anthropic directly under your own Anthropic account.
                  Your usage is governed by your own agreement with Anthropic.
                  Anthropic is not an Owlka sub-processor,
                  because your computer talks to Anthropic
                  directly, not through us.
                </li>
              </ul>
            </section>

            {/*
              Retention periods below are the ones the relay actually enforces
              in code, not aspirations. Verified 2026-07-25 against
              owlka-relay: diag.rs (30 day diagnostics sweep), telemetry.rs
              (90 day ui_events sweep, 30 day desktop_health
              sweep), admin.rs (90 day events sweep,
              OWLKA_METRICS_RETENTION_DAYS), logging.rs (14 day log rotation
              sweep), parking.rs (31 day PARK_MAX_AGE). The deleted sign-in
              code: deletion_receipts.rs (14 days rounded up to a whole day,
              hourly sweep; owlka-relay #122 and #123, publish only once deployed).

              2026-08-01: the two rows that were commitments rather than
              descriptions have been corrected to describe what the code
              actually does. There is NO inactivity sweeper for dormant
              accounts (no such job exists in the relay), and support
              correspondence has NO automatic expiry (contact.rs and
              debug_logs.rs contain no retention code at all). Do not
              reintroduce a period here that nothing enforces. If a sweeper
              ships later, state its real period and cite the file.

              Also corrected: account deletion is immediate in the live
              database but off-box snapshots are kept up to 30 days
              (scripts/backup/hetzner-snapshot.sh: 48 h of 6-hourly, then one a
              day to DAILY_DAYS=30; re-checked 2026-12-20, it was ~28 here), so
              "immediately and permanently" was not accurate on its own.
            */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">
                How long we keep things
              </h2>
              <p>
                We delete on a schedule rather than keeping things
                indefinitely. The periods below are the ones our servers
                actually enforce.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Your account (name, email, device tokens, session
                  token): for as long as you have an Owlka account.</strong> We
                  do not put a timer on it because it is what keeps your account
                  working, and we do not currently delete dormant accounts on a
                  schedule. Delete your account and it is removed from our live
                  database straight away. We also take encrypted backups of that
                  database and keep them for up to about 30 days, so a deleted
                  account can persist in a backup for up to that long before the
                  backup itself expires. After you delete your account, we keep
                  a scrambled code for each sign-in it had, for up to 15 days,
                  so that we can answer correctly if your phone asks again. The
                  code does not contain your name, email or account number.
                  Copies of it in our encrypted backups expire with those
                  backups.
                </li>
                <li>
                  <strong>Device pairing identifiers: used until you unpair or delete your account.</strong> Re-pairing generates new ones and the
                  old ones stop being used. Some records that
                  mention an old identifier last longer, as
                  the connection metadata entry below
                  explains.
                </li>
                <li>
                  <strong>Usage analytics events: 90 days.</strong> Deleted
                  automatically after that.
                </li>
                <li>
                  <strong>Crash reports: we keep the most recent 500.</strong>{" "}
                  Older ones are dropped as new ones arrive.
                </li>
                <li>
                  <strong>Diagnostic log uploads: 30 days.</strong>{" "}
                  This covers
                  both the ones you send by switching on &ldquo;Share
                  diagnostics&rdquo; and the one-off copies our support team
                  asks for.
                </li>
                <li>
                  <strong>Connection metadata (device public-key identifiers, IP
                  address, packet size, timing): 90
                  days.</strong> The latest app version and
                  build, operating system and device model of
                  each device, and when we first and last saw
                  it, are not on that timer. We delete them
                  when you delete the account the device
                  belongs to. For a device that has never been signed in, or
                  that you have removed from your account, we delete them once
                  it has not connected for 90 days, unless we have marked it
                  by hand as a test device or a real one. Logging out does not
                  remove a device from your account. Copies in our encrypted
                  backups expire with those backups.
                </li>
                <li>
                  <strong>Connection health reports from the desktop app: 30 days.</strong>
                </li>
                <li>
                  <strong>Older health reports: no set end date.</strong>{" "}
                  Earlier versions of the desktop app sent a health report only if you
                  switched it on. We keep the latest 14 for each install until you
                  delete your account.
                </li>
                <li>
                  <strong>Relay server logs: 14 days.</strong>
                </li>
                <li>
                  <strong>A sealed message waiting for a device that is offline:
                  deleted as soon as it is delivered, and in any case after 31
                  days.</strong> We cannot read it while it waits.
                </li>
                <li>
                  <strong>Support correspondence: kept until we delete it by
                  hand.</strong> We are not going to claim a tidy period here,
                  because nothing automatically expires it today. If you have
                  written to us, or sent us diagnostic logs through the support
                  form, assume we still hold that thread. Ask us to delete it and
                  we will.
                </li>
              </ul>
              <p className="mt-3">
                Where the law requires us to keep something for longer, for
                example a record we need to defend a legal claim, we keep only
                that record and only for as long as the law requires.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Where your data is, and transfers out of the UK and EEA
              </h2>
              <p>
                The account data and relay metadata described above are stored
                on a single server in <strong>Nuremberg, Germany</strong>, rented
                from Hetzner Online GmbH. Germany is in the European Economic
                Area, so for readers in the EEA this is not an international
                transfer at all, and for readers in the United Kingdom it is
                covered by the UK&rsquo;s adequacy regulations for the EEA.
              </p>
              <p className="mt-4">
                Three of the providers named above may process data outside the
                UK and the EEA in the course of doing their job:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Cloudflare</strong> serves our download host from
                  whichever of its locations is nearest to you, so it may see
                  your IP address outside the UK and EEA.
                </li>
                <li>
                  <strong>Apple</strong> operates Sign in with Apple and the push
                  notification service from its own global infrastructure, which
                  includes the United States.
                </li>
                <li>
                  <strong>Vercel</strong> serves owlka.com, the public website,
                  from a global network. This affects page requests only, not
                  your account data or your messages.
                </li>
              </ul>
              <p className="mt-4">
                Where those transfers happen, they rely on the transfer
                safeguards in each provider&rsquo;s own terms, which is an
                adequacy decision where one applies and otherwise the UK
                International Data Transfer Addendum or the EU Standard
                Contractual Clauses. You can ask us for the detail by emailing{" "}
                <Link
                  href="mailto:support@owlka.com"
                  className="text-mark hover:underline"
                >
                  support@owlka.com
                </Link>
                . Your conversations, code, and memory are not part of any of
                this: they stay on your own devices, apart from
                what a diagnostic log, described above, can
                sometimes include.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Account deletion
              </h2>
              <p>
                You can delete your Owlka account from inside the app. On
                iPhone, open More, then Account. On Android, open More,
                then Account. On either, tap &ldquo;Delete my account and
                data.&rdquo; The app will:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  Wipe the local data on your phone (cached messages, paired
                  device records, keys in the iOS Keychain).
                </li>
                <li>
                  Delete your account on our relay, removing your stored name
                  and email, your device public keys, your push device tokens,
                  and your session tokens, and disconnecting any live session.
                </li>
                <li>
                  For Sign in with Apple accounts, revoke your Apple tokens with
                  Apple&rsquo;s token-revocation service so the sign-in grant is
                  fully torn down.
                </li>
              </ul>
              <p className="mt-3">
                If the app cannot confirm the deletion with our server, it keeps
                the data on your phone and tells you, so you can try again.
                Some or all of your records on our server may already have been
                removed by then. If your sign-in with our server has expired,
                the app asks you to sign in again before anything is deleted.
                On iPhone it then also offers to remove the data from that phone
                only, which does not delete your account. If you are not sure
                your account was deleted, email us and we will check. If the
                in-app flow is unavailable, email{" "}
                <Link
                  href="mailto:support@owlka.com"
                  className="text-mark hover:underline"
                >
                  support@owlka.com
                </Link>{" "}
                and we will delete your account and relay-side records for you.
                Anything stored locally on your own desktop is yours to manage
                on your machine.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Data controller
              </h2>
              <p>
                The data controller for the personal data Owlka processes is{" "}
                {COMPANY_NAME}, a company registered in {COMPANY_JURISDICTION}{" "}
                (Company No. {COMPANY_NUMBER}), registered office{" "}
                {REGISTERED_OFFICE}. For data-protection enquiries, email{" "}
                <Link
                  href="mailto:support@owlka.com"
                  className="text-mark hover:underline"
                >
                  support@owlka.com
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Lawful bases we rely on (UK and EU GDPR)
              </h2>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>
                  <strong>Contract.</strong> Processing your account data (name,
                  email) and device identifiers so we can deliver the account
                  and the Service you have signed up for.
                </li>
                <li>
                  <strong>Legitimate interests.</strong> Processing relay
                  metadata to keep the relay working and to detect abuse, and
                  handling support correspondence you send us. Also the usage
                  analytics that every version of the app starts with switched
                  on, described in the next bullet.
                </li>
                <li>
                  <strong>Consent.</strong>{" "} Crash and diagnostics reporting is
                  off everywhere until you switch it on, and
                  is processed on your consent. The exceptions are one-off
                  copies of a log that our support team asks for: from the
                  computer app, and from test versions of the phone apps,
                  which are sent even with the setting off. Usage analytics
                  works differently, and
                  we
                  will not claim consent where we do not have it: every version
                  of the app starts with usage analytics switched on, so for
                  anyone who has not switched it off we are relying on our
                  legitimate interest in finding out which parts of the app
                  people use and whether a build works, not on consent. You are
                  told at first run, you can switch it off at any time under
                  More, then Account, and you can object to
                  that processing by emailing us.
                </li>
                <li>
                  <strong>Legal obligation.</strong> Where we are required to
                  retain or disclose data under applicable law.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Your rights under UK GDPR and EU GDPR
              </h2>
              <p>
                If you are in the United Kingdom or the European Economic Area,
                you have the right to access the personal data we hold about
                you, to ask us to correct or delete it, to object to or
                restrict our processing of it, and to data portability. You
                also have the right to complain to the UK Information
                Commissioner&rsquo;s Office at{" "}
                <a
                  href="https://ico.org.uk"
                  className="text-mark hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  ico.org.uk
                </a>
                . To exercise any of these rights, email{" "}
                <Link
                  href="mailto:support@owlka.com"
                  className="text-mark hover:underline"
                >
                  support@owlka.com
                </Link>
                . Because the conversation, code, and memory all live on your
                own desktop, the data we hold on you is limited to the items
                listed in &ldquo;What Owlka collects&rdquo; above.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Your rights under California privacy law (CCPA and CPRA)
              </h2>
              <p>
                If you are a California resident, you have the right to know
                what personal information we collect about you, the right to
                request deletion, the right to correct inaccurate information,
                and the right not to be discriminated against for exercising
                these rights. We do not sell or share personal information for
                cross-context behavioural advertising. To make a request, email{" "}
                <Link
                  href="mailto:support@owlka.com"
                  className="text-mark hover:underline"
                >
                  support@owlka.com
                </Link>
                . We will verify your request before acting on it and will
                respond within the timeframes the law sets.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Children</h2>
              <p>
                Owlka is not directed at children. Our declared App Store age
                rating is 13+. We do not knowingly collect personal data from
                children under 13 (or under 16 where local law sets the higher
                floor). If you believe a child has provided us with personal
                data, email{" "}
                <Link
                  href="mailto:support@owlka.com"
                  className="text-mark hover:underline"
                >
                  support@owlka.com
                </Link>{" "}
                and we will delete it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">
                Changes to this policy
              </h2>
              <p>
                If we change this policy, the &ldquo;Last updated&rdquo; date at
                the top of the page will change. Material changes will also be
                announced inside the app the next time you open it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Contact</h2>
              <p>
                Questions, requests, or concerns:{" "}
                <Link
                  href="mailto:support@owlka.com"
                  className="text-mark hover:underline"
                >
                  support@owlka.com
                </Link>
                .
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
