// Single source of truth for platform availability.
//
// Windows shipped on 2026-07-20 (0.1.57): the .exe is hosted and reachable at
// WINDOWS_EXE_URL, so WINDOWS_AVAILABLE is true. The Windows build is
// code-signed (Azure Trusted Signing, "Owlka ltd", Microsoft-timestamped), so
// there is no SmartScreen "unknown publisher" warning.
//
// It carried a "Beta" label until 2026-07-31, when Dharminder ran it on real
// Windows hardware end to end (fresh install, in-app update, pairing window, no
// flashing terminals) and the one defect he found, the Window menu's nine fixed
// tabs, was already fixed and merged. Tim dropped the beta framing that day and
// every beta label for Windows was removed from the site copy. This flag was
// ALREADY true throughout and did not change: the beta label was copy, never a
// gate, so nothing about availability or /api/status moved with it.
export const WINDOWS_AVAILABLE = true;
export const WINDOWS_EXE_URL = "https://download.owlka.com/windows/latest.exe";
// Stable, always-current Mac download pointer. This URL never changes between
// releases, which is the whole point: a browser- or CDN-cached /download page
// can no longer hand a returning visitor an old versioned link (the Jun 2026
// stale-install bug, where the cache moved from the artifact to the pointer).
//
// How freshness is guaranteed:
//   1. On every release the publish pipeline (owlka-desktop scripts/sign-and-
//      notarise.sh) atomically swaps /mac/latest.dmg to the newest signed dmg
//      AND uploads an immutable per-build copy at /mac/owlka-<version>-<sha>.dmg.
//   2. nginx serves latest.dmg with Cache-Control: no-cache, must-revalidate.
//   3. The Cloudflare zone (only download.owlka.com is proxied) has Browser
//      Cache TTL set to "Respect Existing Headers", so that no-cache reaches the
//      client and the browser revalidates the pointer on every click.
// The big immutable per-build files stay CDN-cached (Cache-Control: immutable),
// so bandwidth is unaffected. The pipeline keeps this constant pointed at
// latest.dmg and does NOT rewrite it per release.
export const MAC_DMG_URL = "https://download.owlka.com/mac/latest.dmg";

// The Owlka iPhone app is NOT on the App Store yet.
//
// Verified 2026-07-25: `itunes.apple.com/lookup?bundleId=com.owlkaltd.app`
// returns zero results in both the GB and US storefronts, and an App Store
// search for "owlka" returns nothing of ours. The app ships to testers through
// TestFlight. Until 2026-07-25 six pages told visitors to "install from the App
// Store" and not one of them carried a link, because there is nothing to link
// to. That is worse than a missing link: it is an instruction the visitor
// cannot follow.
//
// TO GO LIVE, two lines: set IOS_APP_STORE_URL to the real listing URL and flip
// IOS_APP_STORE_AVAILABLE to true. Every page that talks about getting the
// iPhone app renders <IPhoneAppNote> / <IPhoneAppCta> from
// src/components/IPhoneAppLink.tsx, which read these two constants, so no page
// copy needs touching. Do NOT guess or construct the URL before Apple has
// issued the listing: a dead App Store link on the download page is a
// conversion hole that looks like a working button.
//
// As with Google Play below, this flag controls whether the App Store badge is
// a LINK, not whether it is shown. The iPhone app was submitted to Apple for
// review on 2026-07-31, so the home page hero renders Apple's official
// "Download on the App Store" lockup at full strength via StoreBadges.tsx,
// non-interactive and captioned "Coming soon", until this flag flips. The
// AppStoreBadge in PlatformMarks.tsx is the separate LIVE-only variant used by
// IPhoneAppLink: that one returns null while the flag is false.
//
// Typed `boolean` rather than left as the literal `false` so the "available"
// branches type-check and stay compiled while the flag is off.
// LIVE since 2026-10-14 (listing id 6782651539; the URL returned HTTP 200 on
// 2026-10-17), so the badge is now a link with no "Coming soon" caption.
export const IOS_APP_STORE_AVAILABLE: boolean = true;
export const IOS_APP_STORE_URL: string | null =
  "https://apps.apple.com/app/owlka/id6782651539";

// The Owlka Android app is LIVE on Google Play.
//
// Verified 2026-09-27 by fetching
// play.google.com/store/apps/details?id=com.owlka.app in both the GB and US
// storefronts: HTTP 200, page title "Owlka – Apps on Google Play". (On
// 2026-07-31 the same URL returned 404; the app was then in review.)
//
// These two constants control whether the Google Play badge is a LINK. With
// the flag on, StoreBadges.tsx renders Google's official "Get it on Google
// Play" lockup as a link to the listing with no "Coming soon" caption, and the
// download page offers the same badge to Android visitors.
//
// If the listing is ever withdrawn, set the flag back to false: the badge then
// returns to its non-interactive "Coming soon" state and nothing dead-ends.
export const ANDROID_PLAY_STORE_AVAILABLE: boolean = true;
export const ANDROID_PLAY_STORE_URL: string | null =
  "https://play.google.com/store/apps/details?id=com.owlka.app";

// Security-page gates (2026-12-20). Each one hides a /security row or section
// that describes something built but NOT yet live for customers. Flip a flag
// to true only after checking the live state named beside it; never before.
//
// PQ_E2E_LIVE: the post-quantum section. Live only when post-quantum
// encryption is ON for customers in RELEASED builds (desktop feed and App
// Store), with the "Where it works" versions re-derived on the day.
// 2026-12-20: the owner decided to switch post-quantum on for all customers,
// so this branch flips the flag. It goes live ONLY with the exact minimum
// versions below, confirmed live on the day, and PQ_VERSIONS_CONFIRMED set to
// true in the same change. What is on is mode 0: post-quantum HYBRID
// confidentiality of message contents (X-Wing: X25519 + ML-KEM-768) with
// CLASSICAL authentication. Never claim post-quantum authentication.
export const PQ_E2E_LIVE: boolean = true;
// The desktop version the post-quantum announcement names, for Mac AND Windows
// (both feeds must say this version before the page goes live). No phone version is named:
// under spec rev 3.11 a Mac upgrades only phones that advertise the new
// capability, and the first such builds (iPhone 1.0.5, Android 1.0.2) are not
// released yet. iPhone 1.0.4 does NOT complete it; never name it here.
// PQ_VERSIONS_CONFIRMED: the owner's decision (2026-12-20) to publish the
// announcement on release day. Outside Vercel preview builds, the build fails
// while PQ_E2E_LIVE is true unless this is true and the version does not
// contain "TBD". Vercel previews build with the section hidden instead.
export const PQ_MIN_DESKTOP_VERSION: string = "0.1.246";
export const PQ_VERSIONS_CONFIRMED: boolean = true;
// PQ_DESKTOP_RELEASED: false = "Today we are releasing Owlka <v>". true = it
// is released. Flip to true only once download.owlka.com/mac/latest.json AND
// windows/latest.json say PQ_MIN_DESKTOP_VERSION or later.
// FLIPPED 2026-12-21 (0.1.246, Mac and Windows).
export const PQ_DESKTOP_RELEASED: boolean = true;
// PQ_PHONE_UPDATES_RELEASED: false = the phone updates that complete
// post-quantum are "coming next". Flip, and name the versions on the page, only
// when the capability-advertising builds are live: iPhone 1.0.5+ on the App
// Store (iTunes lookup com.owlkaltd.app) AND Android 1.0.2+ on Google Play.
export const PQ_PHONE_UPDATES_RELEASED: boolean = false;
// LEDGER_AT_REST_LIVE: "messages waiting on your computer are encrypted".
// Ships in desktop 0.1.243 (owlka-desktop #1265). Flip when
// download.owlka.com/mac/latest.json AND windows/latest.json say 0.1.243+.
// FLIPPED 2026-12-20: both feeds say 0.1.245 (bump 3814d339, which has #1265
// a8658c10 as an ancestor).
export const LEDGER_AT_REST_LIVE: boolean = true;
// MAC_TOOLS_V2_LIVE: "opening a bank website asks you first". Ships in desktop
// 0.1.244 (owlka-desktop #1273, #1275). Flip when the feed says 0.1.244+.
// FLIPPED 2026-12-20: both feeds say 0.1.245 (3814d339 contains a99e4676 and
// 70e12ed9).
export const MAC_TOOLS_V2_LIVE: boolean = true;
// IOS_APP_LOCK_ON_APP_STORE: the Face ID app lock (iOS #800) is in TestFlight
// build 1.0.4 (265) only. While false the page says so. Flip when an iTunes
// lookup on com.owlkaltd.app returns 1.0.4 or later.
export const IOS_APP_LOCK_ON_APP_STORE: boolean = false;
