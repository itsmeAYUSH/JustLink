/**
 * The text of every information page (privacy, terms, about…), in one place. A page is a title,
 * a description for search results and share cards, and sections of paragraphs.
 * app/[slug] turns each entry into a page with its own metadata and share image.
 *
 * The legal pages are plain-language templates, not legal advice: have a lawyer review them
 * before you launch to the public.
 */
export type Section = { heading: string; body: string[]; list?: string[] };

export type InfoPage = {
  slug: string;
  group: "Company" | "Legal";
  title: string;
  /** Under 160 characters: shown in search results and link previews. */
  description: string;
  /** A short line on the share image. */
  ogText: string;
  updated: string;
  intro: string;
  sections: Section[];
  /** Shows the contact block under the text. */
  contact?: boolean;
};

const UPDATED = "December 2026";

export const INFO_PAGES: InfoPage[] = [
  {
    slug: "about",
    group: "Company",
    title: "About JustLink",
    description: "JustLink is a calm, visual home for your bookmarks: rich previews, fast search and private folders, built to stay out of your way.",
    ogText: "A calm, visual home for your bookmarks.",
    updated: UPDATED,
    intro: "Most of us save links in five places and find them in none. JustLink is one calm place to keep them, and to find them again.",
    sections: [
      {
        heading: "What we are building",
        body: [
          "JustLink is a visual bookmark manager. Paste a link and it becomes a card with the page's image, title and description. Search finds it by the words you remember, not the folder you forgot.",
        ],
      },
      {
        heading: "What we believe",
        body: [],
        list: [
          "Your links are yours. Export them any time as HTML or JSON.",
          "Privacy is a feature. No ad trackers, and nothing is sold.",
          "Software should be quick and quiet, with few features done well.",
          "We say plainly what a feature does and does not do. Locked folders, for example, hide links behind a PIN but are not encrypted.",
        ],
      },
      {
        heading: "Get started",
        body: ["Open the app, import your browser bookmarks or paste a few links, and add the Chrome or Edge extension to save pages as you browse."],
      },
    ],
  },
  {
    slug: "contact",
    group: "Company",
    title: "Contact us",
    description: "Questions, feedback or a problem with your account? Get in touch with the JustLink team.",
    ogText: "Questions, feedback or a problem? Say hello.",
    updated: UPDATED,
    intro: "We read every message. Tell us what happened, what you expected, and the page or link involved.",
    contact: true,
    sections: [
      {
        heading: "What helps us help you",
        body: [],
        list: [
          "The email address you sign in with (never your password or PIN).",
          "What you were doing, and what you saw instead.",
          "Your browser and whether you use the extension.",
        ],
      },
      {
        heading: "Data requests",
        body: ["To export or delete your data, you do not need to write to us: both are available from the app. See the privacy policy for how."],
      },
      {
        heading: "Security reports",
        body: ["If you found a vulnerability, please read our security page first and report it privately."],
      },
    ],
  },
  {
    slug: "security",
    group: "Company",
    title: "Security",
    description: "How JustLink protects your account and your links, what locked folders do and do not do, and how to report a vulnerability.",
    ogText: "How we protect your account and your links.",
    updated: UPDATED,
    intro: "A short, honest description of how your data is protected, including what is not protected.",
    sections: [
      {
        heading: "Your account",
        body: [
          "Sign-in is handled by a managed authentication service. Passwords are stored as salted hashes, never in plain text. You can sign out of all devices by deleting or deactivating your account.",
        ],
      },
      {
        heading: "Your data",
        body: [
          "Every table that holds your links, folders and settings uses row-level security: the database itself only returns rows that belong to the signed-in account. Traffic is encrypted in transit with HTTPS.",
        ],
      },
      {
        heading: "Locked folders",
        body: [
          "A locked folder hides its links until you enter a 4-digit PIN. The PIN is stored as a salted hash, and repeated wrong tries pause PIN entry for longer each time. A folder you open locks again after a quiet spell or when you close the tab.",
          "This is access control, not end-to-end encryption: the links are stored normally and are readable by the service. Do not store anything in a locked folder that you would not be comfortable storing in the app.",
        ],
      },
      {
        heading: "Sharing",
        body: ["A shared folder is read-only and reachable only through its private link. Turn sharing off at any time and the link stops working. Locked folders cannot be shared."],
      },
      {
        heading: "Reporting a vulnerability",
        body: [
          "Please report security problems privately through the contact page rather than in public. Include steps to reproduce, and give us a reasonable time to fix the issue before you disclose it. Please do not access other people's data or disrupt the service while testing.",
        ],
      },
    ],
    contact: true,
  },
  {
    slug: "privacy",
    group: "Legal",
    title: "Privacy policy",
    description: "What JustLink stores, why it stores it, who can see it, and how to export or delete your data at any time.",
    ogText: "What JustLink stores, why, and how to remove it.",
    updated: UPDATED,
    intro: "This policy explains what information JustLink collects when you use the website, the app and the browser extension, and what we do with it.",
    sections: [
      {
        heading: "What we collect",
        body: [],
        list: [
          "Account details: the email address you sign in with and, if you add them, your name and profile photo.",
          "Your content: the links you save, their titles, descriptions, preview images, tags, notes and folders, and your saved searches.",
          "Page details you send: when you save a link, we fetch the page to read its public title, description and image. The extension can send the page's head section from your browser to do this more reliably.",
          "Settings: preferences such as layout, image display and a hashed PIN if you set one.",
          "Basic technical data: standard server logs, such as IP address and browser type, used to run and secure the service.",
        ],
      },
      {
        heading: "What we do not collect",
        body: [
          "The extension saves a page only when you click it. It does not track your browsing history, and it does not read pages in the background.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use your information to provide the service: to sign you in, show your library, fetch previews, power search and keep the service secure. We do not sell your data and we do not run advertising trackers.",
        ],
      },
      {
        heading: "Who can see your links",
        body: [
          "Only you, unless you share a folder. A shared folder is visible to anyone with its link, and shows the links, titles and tags in it, never your notes. Locked folders cannot be shared.",
        ],
      },
      {
        heading: "Service providers",
        body: [
          "We use trusted infrastructure providers for hosting, the database and authentication. They process data on our behalf, under their own security commitments, and only to provide their service to us.",
        ],
      },
      {
        heading: "Retention and deletion",
        body: [
          "Deleted links stay in the Trash for seven days so you can restore them, then are removed. You can export all of your links as HTML or JSON, and deactivate or delete your account from your profile page. After deletion your data is removed from the live service, and from backups on their normal schedule.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Depending on where you live, you may have the right to access, correct, export or delete your data, and to object to certain processing. Most of this is available directly in the app. For anything else, contact us.",
        ],
      },
      {
        heading: "Children",
        body: ["JustLink is not directed at children under 13, and we do not knowingly collect their information."],
      },
      {
        heading: "Changes",
        body: ["If we change this policy in a way that matters, we will update the date above and, where appropriate, tell you in the app."],
      },
    ],
    contact: true,
  },
  {
    slug: "terms",
    group: "Legal",
    title: "Terms of use",
    description: "The terms for using JustLink: your content stays yours, what you may and may not do, and the limits of the service.",
    ogText: "The simple rules for using JustLink.",
    updated: UPDATED,
    intro: "By creating an account or using JustLink you agree to these terms. If you do not agree, please do not use the service.",
    sections: [
      {
        heading: "Your account",
        body: [
          "You need to give a valid email address and keep your sign-in details and PIN to yourself. You are responsible for what happens under your account, and you must tell us if you think it has been misused.",
        ],
      },
      {
        heading: "Your content",
        body: [
          "The links, notes and other content you save remain yours. You give us permission to store and process them, and to fetch the pages you link to, only so that we can run the service for you. You are responsible for what you save and share.",
        ],
      },
      {
        heading: "Acceptable use",
        body: ["You agree to follow our acceptable use policy. We may suspend or remove accounts that break it."],
      },
      {
        heading: "Third-party sites",
        body: [
          "Saved links point to websites we do not own or control. We are not responsible for their content, availability or privacy practices, and a preview shows the page as it was when we last fetched it.",
        ],
      },
      {
        heading: "Availability and changes",
        body: [
          "We work to keep JustLink running, but we cannot promise it will always be available or error-free. We may change or retire features. Keep an export of anything you cannot afford to lose.",
        ],
      },
      {
        heading: "No warranty",
        body: ["The service is provided as it is and as available, without warranties of any kind, to the extent the law allows."],
      },
      {
        heading: "Limit of liability",
        body: [
          "To the extent the law allows, we are not liable for indirect or consequential losses, or for loss of data, arising from your use of the service. Nothing here limits liability that cannot be limited by law.",
        ],
      },
      {
        heading: "Ending your account",
        body: ["You can stop using JustLink and delete your account at any time. We may suspend or end access if these terms are broken or to protect the service."],
      },
      {
        heading: "Changes to these terms",
        body: ["We may update these terms. If a change matters, we will update the date above and, where appropriate, tell you in the app. Continuing to use JustLink means you accept the new terms."],
      },
    ],
    contact: true,
  },
  {
    slug: "acceptable-use",
    group: "Legal",
    title: "Acceptable use policy",
    description: "What you may and may not do with JustLink, including limits on automated use, sharing and unlawful content.",
    ogText: "What is and is not okay on JustLink.",
    updated: UPDATED,
    intro: "JustLink is a personal tool. These rules keep it safe and fast for everyone.",
    sections: [
      {
        heading: "Do not",
        body: [],
        list: [
          "Break the law, or save or share content that is unlawful, such as material that exploits children or incites violence.",
          "Use shared folders to spread malware, phishing or spam.",
          "Attack, probe or overload the service, other people's accounts or the sites you link to.",
          "Use bots or scripts to create accounts, or to save or fetch pages in bulk beyond what the app allows.",
          "Try to get around PIN limits, rate limits or other protections.",
          "Impersonate someone else or misrepresent where a shared folder comes from.",
        ],
      },
      {
        heading: "Shared folders",
        body: ["You are responsible for what you share. We may disable a shared folder, without notice, if it is reported or appears to break these rules."],
      },
      {
        heading: "Reporting abuse",
        body: ["If you see something that breaks these rules, tell us through the contact page with the link to the shared folder."],
      },
      {
        heading: "What happens if the rules are broken",
        body: ["We may remove content, disable sharing, or suspend or close the account, depending on how serious it is. Where the law requires it, we may report unlawful content to the authorities."],
      },
    ],
    contact: true,
  },
  {
    slug: "cookies",
    group: "Legal",
    title: "Cookie policy",
    description: "The few cookies JustLink uses to keep you signed in and remember your preferences, and how to control them.",
    ogText: "The few cookies we use, and why.",
    updated: UPDATED,
    intro: "JustLink uses only the cookies it needs to work. There are no advertising or cross-site tracking cookies.",
    sections: [
      {
        heading: "This website",
        body: ["The marketing website sets no cookies of its own."],
      },
      {
        heading: "The app",
        body: [],
        list: [
          "Sign-in: cookies from our authentication service that keep you signed in.",
          "Preferences: small cookies that remember your layout, number of cards per row, image display and whether the sidebar is collapsed.",
        ],
      },
      {
        heading: "Controlling cookies",
        body: [
          "You can clear or block cookies in your browser settings. Blocking the sign-in cookies means you cannot stay signed in, and clearing preferences resets them to the defaults.",
        ],
      },
    ],
    contact: true,
  },
];

export const INFO_BY_SLUG = new Map(INFO_PAGES.map((page) => [page.slug, page]));

/** A short name for menus: "Privacy policy" becomes "Privacy". */
export function shortTitle(page: InfoPage): string {
  return page.title.replace("Cookie policy", "Cookies").replace(" policy", "").replace("About JustLink", "About").replace("Contact us", "Contact").replace("Terms of use", "Terms");
}
