import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { projects } from "@/data/projects";
import { articles } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/projects",
    "/lab",
    "/about",
    "/contact",
    "/blog",
  ];

  const projectRoutes = projects.map(
    (project) => `/projects/${project.id}`
  );

  const blogRoutes = articles.map(
    (article) => `/blog/${article.slug}`
  );

  const routes = [
    ...staticRoutes,
    ...projectRoutes,
    ...blogRoutes,
  ];

  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }));
}