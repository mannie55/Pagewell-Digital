import { expect, test, type Page } from "@playwright/test";

// The banner hides itself under automation; these tests opt back in.
test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    (window as { __pwCookieTest?: boolean }).__pwCookieTest = true;
  });
});

const banner = (page: Page) =>
  page.getByRole("region", { name: "Cookie consent" });

test.describe("on a phone", () => {
  test.use({ viewport: { width: 350, height: 700 } });

  test("waits for a scroll so the hero buttons stay clear, then shows a slim bar", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForTimeout(2000);
    await expect(banner(page)).toBeHidden();

    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(banner(page)).toBeVisible();
    const box = (await banner(page).boundingBox())!;
    expect(box.height).toBeLessThan(150);
  });

  test("shows when a reload reopens the page already scrolled", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(banner(page)).toBeVisible();
    await page.evaluate(() => sessionStorage.clear());
    await page.reload();
    await expect(banner(page)).toBeVisible({ timeout: 4000 });
  });
});

test("Accept is remembered across reloads, pages and the cookie", async ({
  page,
  context,
}) => {
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Accept" }).click();
  await expect(banner(page)).toBeHidden();

  await page.reload();
  await page.goto("/work");
  await page.waitForTimeout(2000);
  await expect(banner(page)).toBeHidden();

  const cookie = (await context.cookies()).find(
    (c) => c.name === "pw-cookie-consent",
  );
  expect(decodeURIComponent(cookie!.value)).toContain('"analytics":true');

  // Losing localStorage alone (some in-app browsers) doesn't bring it back.
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2000);
  await expect(banner(page)).toBeHidden();
});

test("a choice in one tab closes the banner in the others", async ({
  context,
}) => {
  const first = await context.newPage();
  const second = await context.newPage();
  await first.goto("/");
  await second.goto("/services");
  await expect(banner(first)).toBeVisible({ timeout: 4000 });
  await expect(banner(second)).toBeVisible({ timeout: 4000 });

  await banner(second).getByRole("button", { name: "Reject" }).click();
  await expect(banner(second)).toBeHidden();
  await expect(banner(first)).toBeHidden();
});

test("later pages of the visit show it straight away, without the delay", async ({
  page,
}) => {
  await page.goto("/");
  await expect(banner(page)).toBeVisible({ timeout: 4000 });
  await page.goto("/about");
  await expect(banner(page)).toBeVisible({ timeout: 600 });
});

test("Cookie settings in the footer reopens the choice", async ({ page }) => {
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Accept" }).click();
  await expect(banner(page)).toBeHidden();

  await page
    .getByRole("contentinfo")
    .getByRole("button", { name: "Cookie settings" })
    .click();
  await expect(banner(page)).toBeVisible();
  const analytics = banner(page).getByRole("switch", { name: "Analytics" });
  await expect(analytics).toBeChecked();
  await analytics.click();
  await banner(page).getByRole("button", { name: "Save choices" }).click();
  await expect(banner(page)).toBeHidden();

  const saved = await page.evaluate(() =>
    localStorage.getItem("pw-cookie-consent"),
  );
  expect(saved).toContain('"analytics":false');
});
