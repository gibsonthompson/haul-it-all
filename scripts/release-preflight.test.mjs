import assert from "node:assert/strict";
import test from "node:test";
import { previewIsProtected } from "./release-preflight.mjs";

test("preview checks require the Vercel sign-in gate and noindex", () => {
  const check = (status, location, robots) => previewIsProtected({
    status, headers: new Headers({ location, "x-robots-tag": robots }),
  });
  const signIn = "https://vercel.com/sso-api?url=preview";
  assert.equal(check(302, signIn, "noindex"), true);
  assert.equal(check(302, signIn, "follow, NOINDEX"), true);
  assert.equal(check(302, signIn, "follow"), false);
  assert.equal(check(302, "https://example.com/login", "noindex"), false);
  assert.equal(check(308, "/about", "noindex"), false);
  assert.equal(check(200, signIn, "noindex"), false);
});
