import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_SETTINGS,
  SETTINGS_LIMITS,
  TURN_SKILLS_CHANNEL,
  apply,
  buildPythonArgs,
  clearProactiveRecommendationCache,
  createProactiveRecommender,
  proactivePublicSettings,
  selectProactiveRecommendations,
} from "../index.js";
import { chineseSkillDescription, chineseSkillName } from "../proactive-zh.js";

const proactiveOk = (value) => ({ exitCode: 0, stdout: JSON.stringify(value), stderr: "", timedOut: false });

function makeRpcCtx() {
  const rpcHandlers = new Map();
  const effects = [];
  const registrations = [];
  const ctx = {
    connection: {
      rpc: {
        handle(channel, handler) {
          rpcHandlers.set(channel, handler);
        },
      },
    },
    slots: {
      register(options, component) {
        registrations.push({ options, component });
        return () => {};
      },
    },
    get() { return undefined; },
    tools: { register(definition) { return () => {}; } },
    skills: { register(skill) { return () => {}; }, async list() { return []; } },
    systemPrompt: { section(section) { return () => {}; } },
    inject(_services, callback) { callback(ctx); },
    effect(factory, label) {
      const dispose = factory();
      effects.push({ label, dispose });
      return dispose;
    },
  };
  return { ctx, rpcHandlers, effects, registrations };
}

test("proactive-keywords python args keep the draft as one local argument", () => {
  assert.deepEqual(
    buildPythonArgs({ command: "proactive-keywords", task: "帮我处理一个 bug；不要当成参数" }),
    ["proactive-keywords", "--json", "--", "帮我处理一个 bug；不要当成参数"],
  );
  assert.deepEqual(proactivePublicSettings({ proactiveMode: true, proactiveResults: 9, proactiveDebounceMs: 50, minDownloads: 1500, minStars: 30 }), {
    proactiveMode: true,
    proactiveResults: SETTINGS_LIMITS.proactiveResults.max,
    proactiveDebounceMs: SETTINGS_LIMITS.proactiveDebounceMs.min,
    proactiveMarketFallback: true,
    proactiveTranslateToChinese: true,
    minDownloads: 1500,
    minStars: 30,
  });
});

test("local Chinese glossary translates skill names and summaries without any network or model call", () => {
  assert.equal(chineseSkillName("receiving-code-review"), "接收代码评审");
  assert.equal(chineseSkillName("requesting-code-review"), "发起代码评审");
  assert.equal(chineseSkillName("code-audit"), "代码安全审计");
  assert.equal(chineseSkillName("dev-expert", "编程专家.Skill P8级编程助手"), "编程专家");
  assert.equal(chineseSkillName("pptx"), "PPT 演示文稿");
  assert.equal(chineseSkillName("Slides Studio"), "幻灯片工作室");
  assert.equal(chineseSkillName("debug-helper", "调试助手：定位报错"), "调试助手");
  assert.equal(chineseSkillName("code-review"), "代码评审");
  assert.equal(chineseSkillName("mystery-token-xyz"), "mystery-token-xyz");
  assert.equal(chineseSkillName("未知技能"), "未知技能");
  assert.equal(chineseSkillName(""), "");
  assert.equal(chineseSkillDescription("调试助手：定位报错", "debug-helper"), "调试助手：定位报错");
  assert.equal(chineseSkillDescription("Build slide decks from an outline.", "Slides Studio"), "构建演示文稿根据大纲。");
  assert.match(chineseSkillDescription("Debugging bug fixing troubleshooting error analysis for code.", "debug-helper"), /调试/);
  assert.match(chineseSkillDescription("Debugging bug fixing troubleshooting error analysis for code.", "debug-helper"), /Bug 修复/);
  assert.equal(chineseSkillDescription("mystery", "unknown"), "mystery");
  assert.equal(chineseSkillDescription("", "pptx"), "PPT 演示文稿");
});

test("proactive recommender serves installed skills first and skips the market when they fill the target", async () => {
  clearProactiveRecommendationCache();
  const calls = [];
  const summaries = [
    { name: "debug-helper", description: "Debugging bug fixing troubleshooting error analysis for code.", provider: "filesystem", source: "user", path: "C:/private/secret/debug-helper", invocation: { modelInvocable: true, userInvocable: true } },
    { name: "bug-fix-expert", description: "Bug fixing and debugging code failures.", provider: "plugin", source: "plugin", path: "C:/private/secret/bug-fixer", invocation: { modelInvocable: true, userInvocable: true } },
    { name: "code-triage", description: "Troubleshooting bugs and debugging error logs.", provider: "filesystem", source: "user", invocation: { modelInvocable: true, userInvocable: true } },
    { name: "error-analyst", description: "Error analysis and bug fixing for debugging tricky exceptions.", provider: "filesystem", source: "user", invocation: { modelInvocable: true, userInvocable: true } },
    { name: "slide-builder", description: "Create PowerPoint presentations and slides.", provider: "filesystem", source: "user", invocation: { modelInvocable: true, userInvocable: true } },
  ];
  const recommend = createProactiveRecommender({
    runPython: async (args, _signal, _settings, context) => {
      calls.push({ args, context });
      return proactiveOk({
        eligible: true,
        keywords: ["debugging", "bug fixing", "troubleshooting", "error analysis"],
        search_queries: ["debugging", "bug fixing", "troubleshooting"],
      });
    },
    listSummaries: async () => summaries,
    now: () => 1_700_000_000_000,
  });
  try {
    const draft = "帮我处理一个 bug，修复这段代码";
    const result = await recommend({}, { sessionId: "session-proactive", draft }, {
      proactiveMode: true, proactiveResults: 4, proactiveDebounceMs: 600, proactiveMarketFallback: true,
      minDownloads: 1000, minStars: 20,
    });
    assert.equal(result.eligible, true);
    assert.equal(result.market, "skipped-installed");
    assert.equal(result.keywords.includes("debugging"), true);
    assert.equal(result.recommendations.length, 4);
    assert.ok(result.recommendations.every((item) => item.kind === "installed" && item.source === "installed"));
    assert.equal(result.recommendations.find((item) => item.name === "debug-helper").label_zh, "调试助手");
    assert.equal(result.recommendations.find((item) => item.name === "bug-fix-expert").label_zh, "Bug 修复专家");
    assert.ok(result.recommendations.every((item) => !("path" in item) && !JSON.stringify(item).includes("C:/private")));
    assert.equal(JSON.stringify(result).includes(draft), false, "the raw draft must not be echoed in recommendations");
    assert.equal(calls.length, 1, "market search must not run when installed matches fill the configured target");
    assert.deepEqual(calls[0].args, ["proactive-keywords", "--json", "--", draft]);
    assert.equal(calls[0].context.timeoutMs, 5000);
    assert.ok(result.recommendations.every((item) => item.relevance > 0 && item.relevance <= 1));
  } finally {
    clearProactiveRecommendationCache();
  }
});

test("proactive recommender fills gaps from eligible markets with generic keyword-only queries and caches them", async () => {
  clearProactiveRecommendationCache();
  const calls = [];
  const draft = "帮我把季度汇报做成PPT";
  const marketResults = [
    { source: "clawhub", name: "Slides Studio", target: "clawhub:studio/slides", description: "Build slide decks", metrics: { downloads: 50000, stars: 880 }, reputation: { eligible: true, endorsements: { kind: "stars", count: 880 } }, recommendation: { score: 91.2 } },
    { source: "clawhub", name: "Deck Designer", target: "clawhub:studio/deck", description: "Presentation design", metrics: { downloads: 30000, stars: 420 }, reputation: { eligible: true, endorsements: { kind: "stars", count: 420 } }, recommendation: { score: 80.1 } },
    { source: "skillpie", name: "Slide Hero", target: "skillpie:slide-hero", description: "Slides for reports", metrics: { downloads: 12000, likes: 130 }, reputation: { eligible: true, endorsements: { kind: "likes", count: 130 } }, recommendation: { score: 73.5 } },
    { source: "clawhub", name: "Slides Studio", target: "clawhub:other/slides-studio", description: "Duplicate display name", metrics: { downloads: 9000, stars: 100 }, reputation: { eligible: true, endorsements: { kind: "stars", count: 100 } }, recommendation: { score: 60 } },
    { source: "clawhub", name: "Unrated Deck", target: "clawhub:new/unrated", description: "Too new", metrics: { downloads: 5, stars: 1 }, reputation: { eligible: false, endorsements: { kind: "stars", count: 1 } }, recommendation: { score: 20 } },
    { source: "skills.sh", name: "No Endorsement API", target: "skills.sh:owner/no-endorsements", description: "Discovery lead only", metrics: { downloads: 97000 }, reputation: { eligible: false, endorsements: { kind: "endorsements", count: 0 } }, recommendation: { score: 70 } },
  ];
  const runner = async (args, _signal, _settings, context) => {
    calls.push({ args, context });
    if (args[0] === "proactive-keywords") {
      return proactiveOk({
        eligible: true,
        keywords: ["ppt", "presentation", "slides"],
        search_queries: ["ppt", "presentation", "slides"],
      });
    }
    assert.equal(args[0], "search");
    return proactiveOk({ results: marketResults });
  };
  const installed = [{ name: "pptx", description: "Create and edit PowerPoint presentation slides.", provider: "bundled", source: "bundled", invocation: { modelInvocable: true, userInvocable: true } }];
  const recommend = createProactiveRecommender({ runPython: runner, listSummaries: async () => installed, now: () => 1_700_000_000_000 });
  const settings = {
    proactiveMode: true, proactiveResults: 3, proactiveDebounceMs: 600, proactiveMarketFallback: true,
    minDownloads: 1500, minStars: 30,
  };
  try {
    const first = await recommend({}, { sessionId: "session-ppt", draft }, settings);
    assert.equal(first.eligible, true);
    assert.equal(first.market, "ok");
    assert.equal(first.keywords.includes("ppt"), true);
    assert.deepEqual(first.recommendations.map((item) => item.name), ["pptx", "Slides Studio", "Deck Designer"]);
    assert.deepEqual(first.recommendations.map((item) => item.kind), ["installed", "market", "market"]);
    const market = first.recommendations[1];
    assert.equal(market.id, "market:clawhub:studio/slides");
    assert.equal(market.target, "clawhub:studio/slides");
    assert.deepEqual(market.metrics, { downloads: 50000, endorsements: 880, endorsement_kind: "stars" });
    assert.equal(market.label_zh, "幻灯片工作室");
    assert.equal(market.description_zh, "构建演示文稿");
    assert.equal(market.recommendation_score, 91.2);
    assert.equal(first.recommendations.some((item) => item.name === "Unrated Deck"), false);
    assert.equal(first.recommendations.some((item) => item.name === "No Endorsement API"), false);
    assert.equal(first.recommendations.some((item) => item.name === "Slide Hero"), false, "the configured cap is 3 and installed is first");
    assert.equal(JSON.stringify(first).includes(draft), false);
    assert.equal(JSON.stringify(first).includes("C:/"), false);

    const searchCall = calls.find((call) => call.args[0] === "search");
    assert.ok(searchCall);
    assert.deepEqual(searchCall.args.slice(0, 5), ["search", "ppt", "presentation", "slides", "--limit"]);
    assert.equal(searchCall.args.join(" ").includes(draft), false, "search receives generic keywords only");
    assert.equal(searchCall.args.includes("--min-downloads"), true);
    assert.equal(searchCall.args[searchCall.args.indexOf("--min-downloads") + 1], "1500");
    assert.equal(searchCall.args[searchCall.args.indexOf("--min-endorsements") + 1], "30");
    assert.equal(searchCall.context.timeoutMs, 9000);

    const beforeSecond = calls.filter((call) => call.args[0] === "search").length;
    const second = await recommend({}, { sessionId: "session-ppt", draft: `${draft} ` }, settings);
    assert.deepEqual(second.recommendations.map((item) => item.name), ["pptx", "Slides Studio", "Deck Designer"]);
    assert.equal(calls.filter((call) => call.args[0] === "search").length, beforeSecond, "identical keyword search must hit the in-memory cache");

    const differentFloors = await recommend({}, { sessionId: "session-ppt", draft }, { ...settings, minDownloads: 2000 });
    assert.equal(calls.filter((call) => call.args[0] === "search").length, beforeSecond + 1, "a changed reputation floor must not reuse the old cache entry");
    assert.equal(differentFloors.market, "ok");
  } finally {
    clearProactiveRecommendationCache();
  }
});

test("proactive recommender respects the disabled switch, market opt-out, and bounded market failures", async () => {
  clearProactiveRecommendationCache();
  let calls = 0;
  const analysis = { eligible: true, keywords: ["debugging"], search_queries: ["debugging", "bug fixing"] };
  const runPython = async (args) => {
    calls += 1;
    if (args[0] === "proactive-keywords") return proactiveOk(analysis);
    if (args[0] === "search") return { exitCode: 1, stdout: "", stderr: "network failed", timedOut: true };
    throw new Error(`unexpected helper command ${args[0]}`);
  };
  const installed = [{ name: "debug-helper", description: "Debugging bug fixing.", provider: "filesystem", source: "user", invocation: { modelInvocable: true, userInvocable: true } }];
  const recommend = createProactiveRecommender({ runPython, listSummaries: async () => installed, now: () => 1_700_000_000_000 });
  try {
    const disabled = await recommend({}, { sessionId: "s", draft: "帮我处理bug" }, { proactiveMode: false });
    assert.equal(disabled.reason, "disabled");
    assert.deepEqual(disabled.recommendations, []);
    assert.equal(calls, 0, "the switch must stop analysis before the local helper runs");

    const localOnly = await recommend({}, { sessionId: "s", draft: "帮我处理bug" }, {
      proactiveMode: true, proactiveResults: 4, proactiveDebounceMs: 600, proactiveMarketFallback: false,
    });
    assert.equal(localOnly.market, "disabled");
    assert.equal(localOnly.recommendations.length, 1);
    assert.equal(localOnly.recommendations[0].kind, "installed");
    assert.equal(calls, 1, "turning market fallback off must make no search call");

    const timedOut = await recommend({}, { sessionId: "s", draft: "帮我处理bug" }, {
      proactiveMode: true, proactiveResults: 4, proactiveDebounceMs: 600, proactiveMarketFallback: true,
    });
    assert.equal(timedOut.market, "timeout");
    assert.equal(timedOut.eligible, true);
    assert.equal(timedOut.recommendations.length, 1);
    assert.equal(timedOut.recommendations[0].kind, "installed");
    assert.equal(calls, 3, "one local extraction plus one bounded search attempt");
  } finally {
    clearProactiveRecommendationCache();
  }
});

test("proactive recommendation merge deduplicates names case-insensitively and caps at 5", () => {
  const installed = [{ id: "installed:A", name: "A" }, { id: "installed:a", name: "a" }];
  const market = ["b", "c", "d", "e", "f", "g"].map((name) => ({ id: `market:${name}`, name }));
  assert.deepEqual(selectProactiveRecommendations(installed, market, 3).map((item) => item.name), ["A", "b", "c"]);
  assert.deepEqual(selectProactiveRecommendations(installed, market, 99).map((item) => item.name), ["A", "b", "c", "d", "e"]);
  assert.deepEqual(selectProactiveRecommendations(undefined, undefined, 4), []);
});

test("proactive RPC validates payload and remains inert while the mode is disabled", async () => {
  clearProactiveRecommendationCache();
  const { ctx, rpcHandlers } = makeRpcCtx();
  apply(ctx, { proactiveMode: false });
  const handler = rpcHandlers.get(TURN_SKILLS_CHANNEL);
  assert.equal(typeof handler, "function");
  assert.equal((await handler("proactive-recommend", { sessionId: "bad id", draft: "x" })).error.code, "bad-request");
  assert.equal((await handler("proactive-recommend", { sessionId: "session-demo", draft: 7 })).error.code, "bad-request");
  assert.equal((await handler("proactive-recommend", { sessionId: "session-demo", draft: "x".repeat(8001) })).error.code, "bad-request");
  const value = await handler("proactive-recommend", { sessionId: "session-demo", draft: "帮我处理一个bug" });
  assert.equal(value.ok, true);
  assert.equal(value.value.eligible, false);
  assert.equal(value.value.reason, "disabled");
  assert.deepEqual(value.value.recommendations, []);
});

test("proactive recommender extracts keywords through the bundled local Python helper without network", async () => {
  clearProactiveRecommendationCache();
  try {
    const recommend = createProactiveRecommender({ listSummaries: async () => [] });
    const result = await recommend({}, { sessionId: "session-local", draft: "这个函数报错了，帮我修复" }, {
      proactiveMode: true, proactiveResults: 4, proactiveDebounceMs: 600, proactiveMarketFallback: false,
    });
    assert.equal(result.eligible, true);
    assert.equal(result.market, "disabled");
    assert.deepEqual(result.keywords.slice(0, 3), ["debugging", "bug fixing", "troubleshooting"]);
    assert.deepEqual(result.recommendations, []);
    assert.equal(JSON.stringify(result).includes("函数报错"), false);
    const skipped = await recommend({}, { sessionId: "session-local", draft: "你好" }, {
      proactiveMode: true, proactiveResults: 4, proactiveDebounceMs: 600, proactiveMarketFallback: false,
    });
    assert.equal(skipped.eligible, false);
    assert.deepEqual(skipped.recommendations, []);
  } finally {
    clearProactiveRecommendationCache();
  }
});
