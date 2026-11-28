import { test, expect } from "@playwright/test";
import { profile } from "../../src/data/profile";
import { projects } from "../../src/data/projects";
import { articles } from "../../src/data/articles";

test.describe("Portfolio Website", () => {
  test("homepage loads", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(
      `${profile.name} | ${profile.role}`
    );

    await expect(
      page.getByRole("heading", { level: 1 })
    ).toBeVisible();
  });

  test("projects page loads", async ({ page }) => {
    await page.goto("/projects");

    await expect(
      page.getByRole("heading", { level: 1 })
    ).toBeVisible();
  });

  for (const project of projects) {
    test(`project loads: ${project.title}`, async ({ page }) => {
      await page.goto(`/projects/${project.id}`);

      await expect(
        page.getByRole("heading", {
          name: project.title,
          exact: true,
        })
      ).toBeVisible();
    });
  }

  test("engineering lab loads", async ({ page }) => {
    await page.goto("/lab");

    await expect(
      page.getByRole("heading", {
        name: "Cache Playground",
      })
    ).toBeVisible();
  });

  test("about page loads", async ({ page }) => {
    await page.goto("/about");

    await expect(
      page.getByRole("heading", { level: 1 })
    ).toBeVisible();
  });

  test("contact page loads", async ({ page }) => {
    await page.goto("/contact");

    await expect(
      page.getByRole("heading", { level: 1 })
    ).toBeVisible();
  });

  for (const article of articles) {
    test(`article loads: ${article.title}`, async ({ page }) => {
      await page.goto(`/blog/${article.slug}`);

      await expect(
        page.getByRole("heading", {
          name: article.title,
          exact: true,
        })
      ).toBeVisible();
    });
  }

  test("sitemap works", async ({ request }) => {
    const response = await request.get("/sitemap.xml");

    expect(response.ok()).toBeTruthy();
  });

  test("custom 404 page works", async ({ page }) => {
    await page.goto("/invalid-page");

    await expect(
      page.getByText("HTTP STATUS / 404")
    ).toBeVisible();
  });
});