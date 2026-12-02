import type { MetadataRoute } from "next";

/** Everything in the app is private except the sign-in page. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/login", disallow: "/" } };
}
