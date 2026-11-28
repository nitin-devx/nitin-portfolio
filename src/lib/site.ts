import { profile } from "@/data/profile";

export const siteConfig = {
  name: profile.name,

  title: `${profile.name} | ${profile.role}`,

  description: profile.introduction,

  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000",

  github: profile.links.github,
};