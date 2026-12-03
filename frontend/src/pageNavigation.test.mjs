import test from "node:test";
import assert from "node:assert/strict";
import {appPageUrl, readAppPage} from "./pageNavigation.ts";

test("bookmark then Back to dashboard clears predictions navigation", () => {
  const origin = "http://localhost:5173";
  const saved = appPageUrl(`${origin}/`, "predictions");
  assert.equal(readAppPage(origin + saved), "predictions");
  const dashboard = appPageUrl(origin + saved, "dashboard");
  assert.equal(dashboard, "/");
  assert.equal(readAppPage(origin + dashboard), "dashboard");
});
test("legacy prediction links cannot override explicit dashboard navigation", () => {
  const href = "http://localhost:5173/?view=predictions#predictions";
  const dashboard = appPageUrl(href, "dashboard");
  assert.equal(dashboard, "/");
  assert.equal(readAppPage("http://localhost:5173" + dashboard), "dashboard");
  assert.equal(readAppPage("http://localhost:5173/#predictions"), "predictions");
});
test("navigation preserves hosting subpaths and unrelated query parameters", () => {
  const href = "https://example.test/stocks/?theme=dark#predictions";
  assert.equal(appPageUrl(href, "dashboard"), "/stocks/?theme=dark");
  assert.equal(appPageUrl(href, "predictions"), "/stocks/?theme=dark&view=predictions");
});


test("notifications navigation supports direct links and returning home",()=>{
 assert.equal(readAppPage("http://localhost/?view=notifications"),"notifications");
 assert.equal(appPageUrl("http://localhost/app/?view=notifications","dashboard"),"/app/");
});
