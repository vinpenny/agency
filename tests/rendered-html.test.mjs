import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Upclicker landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Upclicker — Make AI useful<\/title>/i);
  assert.match(html, /Most AI in a business is decoration/);
  assert.match(html, /Deploy AI only where it earns its keep/);
  assert.match(html, /Find the highest-leverage bottleneck/);
  assert.match(html, /Why work with someone who's actually run the thing/);
  assert.match(html, /30 minutes\. No prep\./);
  assert.match(html, /Start getting real results/);
  assert.match(html, /Clarity call/);
  assert.match(html, /https:\/\/cal\.com\/thatvincent\/30min/);
  assert.match(html, /href="#book">Book a 30-minute call/);
  assert.match(html, /href="#book">Schedule a call/);
  assert.match(html, /aria-label="Use light mode"/);
  assert.match(html, /theme=dark/);
  assert.doesNotMatch(html, /href="https:\/\/cal\.com\/thatvincent\/30min"/);
  assert.match(html, /embed=true&amp;theme=dark|embed=true&theme=dark/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /og-image\.svg/);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview|react-loading-skeleton/i);
});
