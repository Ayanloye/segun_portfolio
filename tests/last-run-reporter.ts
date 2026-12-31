import { writeFileSync } from "node:fs";
import type { FullConfig, Reporter, Suite, TestCase, TestResult } from "@playwright/test/reporter";

// Saves the outcome of each run to app/last-run.json, which the site displays.
// A test counts as passed only if it passed on every screen size.
export default class LastRunReporter implements Reporter {
  private order: string[] = [];
  private results = new Map<string, boolean>();

  onBegin(_config: FullConfig, suite: Suite) {
    this.order = [...new Set(suite.allTests().map((test) => test.title))];
  }

  onTestEnd(test: TestCase, result: TestResult) {
    if (result.status === "skipped" || result.status === "interrupted") return;
    const before = this.results.get(test.title) ?? true;
    this.results.set(test.title, before && result.status === "passed");
  }

  onEnd() {
    const tests = this.order
      .filter((title) => this.results.has(title))
      .map((title) => ({ title, passed: this.results.get(title) === true }));
    if (tests.length === 0) return;
    const date = new Date().toISOString().slice(0, 10);
    writeFileSync("app/last-run.json", JSON.stringify({ date, tests }, null, 2) + "\n");
  }
}
