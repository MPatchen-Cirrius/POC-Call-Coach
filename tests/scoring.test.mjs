import assert from "node:assert/strict";
import test from "node:test";

import {
  calls,
  getCallById,
  getDashboardSummary,
  getRepSummary,
  getRepExperienceSummary,
  getReviewStatusSummary,
  getTalkListenFlag,
  getVoiceCallRecord,
} from "../src/data.mjs";

test("getTalkListenFlag classifies high, balanced, and low rep talk time", () => {
  assert.equal(getTalkListenFlag(72).level, "High rep talk time");
  assert.equal(getTalkListenFlag(49).level, "Balanced");
  assert.equal(getTalkListenFlag(31).level, "Low rep talk time");
});

test("getRepSummary aggregates call count, next steps, score, and ratio for a rep", () => {
  const summary = getRepSummary("Alex Kennedy");

  assert.equal(summary.rep, "Alex Kennedy");
  assert.equal(summary.callCount, 3);
  assert.equal(summary.nextStepRate, 67);
  assert.equal(summary.averageScore, 82);
  assert.equal(summary.averageRepTalkPercent, 56);
});

test("getRepSummary rolls Rickey East's additional calls into dashboard metrics", () => {
  const summary = getRepSummary("Rickey East");

  assert.equal(summary.rep, "Rickey East");
  assert.equal(summary.callCount, 3);
  assert.equal(summary.nextStepRate, 67);
  assert.equal(summary.averageScore, 67);
  assert.equal(summary.averageRepTalkPercent, 60);
  assert.deepEqual(
    summary.calls.map((call) => call.account),
    ["Allied Technologies", "MetroFab Systems", "Northstar Logistics"],
  );
});

test("getDashboardSummary returns aggregate coaching metrics and sorted priority calls", () => {
  const summary = getDashboardSummary();

  assert.equal(summary.totalCalls, calls.length);
  assert.equal(summary.totalCalls, 8);
  assert.equal(summary.firmNextStepRate, 75);
  assert.equal(summary.averageDiscovery, 3.9);
  assert.equal(summary.averageObjectionHandling, 3.4);
  assert.equal(summary.averageValueArticulation, 3.8);
  assert.equal(summary.priorityCalls[0].id, "call-005");
});

test("getCallById returns the selected call and undefined for a missing call", () => {
  assert.equal(getCallById("call-003").account, "Orana Manufacturing");
  assert.equal(getCallById("missing"), undefined);
});

test("getReviewStatusSummary rolls manager review workflow into dashboard metrics", () => {
  const summary = getReviewStatusSummary();

  assert.equal(summary.totalCalls, 8);
  assert.equal(summary.needsReview, 3);
  assert.equal(summary.reviewed, 2);
  assert.equal(summary.coached, 2);
  assert.equal(summary.dismissed, 1);
  assert.equal(summary.completedReviews, 5);
  assert.equal(summary.completionRate, 63);
});

test("getVoiceCallRecord returns Salesforce voice call display details for a call", () => {
  const voiceCall = getVoiceCallRecord("call-005");

  assert.equal(voiceCall.call.id, "call-005");
  assert.equal(voiceCall.voiceCallNumber, "VC-00007540");
  assert.equal(voiceCall.phoneNumber, "+13032288752");
  assert.equal(voiceCall.relatedRecord.name, "Allied Technologies");
  assert.equal(voiceCall.transcript.length, 4);
  assert.equal(voiceCall.managerCoaching.status, "Needs Review");
});

test("getRepExperienceSummary returns rep-facing coaching work", () => {
  const summary = getRepExperienceSummary("Rickey East");

  assert.equal(summary.rep, "Rickey East");
  assert.equal(summary.averageScore, 67);
  assert.equal(summary.openCoachingItems.length, 1);
  assert.equal(summary.openCoachingItems[0].account, "Allied Technologies");
  assert.equal(summary.managerFeedback.length, 2);
  assert.equal(summary.practiceScenario.title, "Practice objection handling");
});

test("getRepExperienceSummary includes rep trend, next actions, and approved response guidance", () => {
  const summary = getRepExperienceSummary("Rickey East");

  assert.deepEqual(
    summary.scoreTrend.map((item) => [item.account, item.score, item.status]),
    [
      ["Allied Technologies", 47, "Needs Review"],
      ["MetroFab Systems", 73, "Reviewed"],
      ["Northstar Logistics", 80, "Coached"],
    ],
  );
  assert.deepEqual(
    summary.nextBestActions.map((action) => action.label),
    ["Review priority call", "Practice objection response", "Use approved response"],
  );
  assert.equal(summary.approvedResponse.title, "Implementation workload objection");
  assert.match(summary.approvedResponse.body, /acknowledge the workload concern/i);
  assert.equal(summary.skillFocus[0].metric, "Objection handling");
  assert.equal(summary.skillFocus[0].current, 2);
});
