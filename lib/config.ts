/** The JustLink web app, which lives in its own repository. Every "Open app" / "Start free" button points here. */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "https://just-link.vercel.app").replace(/\/$/, "");

/** The maker's site, linked from the landing page footer. */
export const AUTHOR_URL = "https://ayushsagar.in";

/** Where messages from the contact page go. Set NEXT_PUBLIC_CONTACT_EMAIL; with none, the page says contact details are coming. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
