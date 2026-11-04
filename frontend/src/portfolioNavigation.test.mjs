import test from "node:test";
import assert from "node:assert/strict";
import {appPageUrl, readAppPage} from "./pageNavigation.ts";

test("Portfolio links survive reload and return to Dashboard or Saved Predictions", () => {
  const origin = "http://127.0.0.1:5173";
  const portfolio = appPageUrl(origin + "/?theme=dark#predictions", "portfolio");
  assert.equal(portfolio, "/?theme=dark&view=portfolio");
  assert.equal(readAppPage(origin + portfolio), "portfolio");
  assert.equal(appPageUrl(origin + portfolio, "dashboard"), "/?theme=dark");
  assert.equal(readAppPage(origin + appPageUrl(origin + portfolio, "predictions")), "predictions");
  assert.equal(readAppPage(origin + "/#portfolio"), "portfolio");
  assert.equal(readAppPage(origin + "/?view=dashboard#portfolio"), "dashboard");
});
