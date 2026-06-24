export const metricDefinitions = [
  {
    key: "nextStepSet",
    label: "Next-step clarity",
    format: "Firm next step set",
    scale: "Y/N",
    color: "#1b96ff",
  },
  {
    key: "discoveryQuality",
    label: "Discovery quality",
    format: "Open-ended questions, pain depth, quantified impact",
    scale: "1-5",
    color: "#032d60",
  },
  {
    key: "objectionHandling",
    label: "Objection handling",
    format: "Acknowledge, clarify, respond, confirm",
    scale: "1-5",
    color: "#2e844a",
  },
  {
    key: "valueArticulation",
    label: "Value articulation",
    format: "Tied solution to stated pain and goals",
    scale: "1-5",
    color: "#00a1b2",
  },
  {
    key: "repTalkPercent",
    label: "Talk-listen ratio",
    format: "Rep talk time surfaced as a coaching flag",
    scale: "%",
    color: "#fe9339",
  },
];

export const calls = [
  {
    id: "call-001",
    rep: "Alex Kennedy",
    account: "Advanced Communications",
    stage: "Discovery",
    date: "Jun 17, 2026",
    nextStepSet: true,
    discoveryQuality: 4,
    objectionHandling: 4,
    valueArticulation: 4,
    repTalkPercent: 52,
    reviewStatus: "Reviewed",
    reviewReason: "Strong discovery call selected for calibration.",
    managerNote: "Reviewed with Alex; use as a clean example of next-step confirmation.",
    evidence: [
      "Prospect confirmed implementation review with operations lead next Tuesday.",
      "Rep asked three open-ended questions before presenting capabilities.",
      "Safety audit delay was tied to cost of missed customer onboarding date.",
    ],
    coaching: [
      "Quantify the financial impact earlier in discovery.",
      "Confirm owner and time zone when setting the follow-up.",
    ],
  },
  {
    id: "call-002",
    rep: "Alex Kennedy",
    account: "Universal Services",
    stage: "Proposal/Quote",
    date: "Jun 16, 2026",
    nextStepSet: true,
    discoveryQuality: 5,
    objectionHandling: 4,
    valueArticulation: 5,
    repTalkPercent: 61,
    reviewStatus: "Coached",
    reviewReason: "High-value call with coachable talk-time moment.",
    managerNote: "Coached Alex to trim setup explanation and reuse buyer language.",
    evidence: [
      "Prospect described a 45-day target for reducing manual supervisor follow-up.",
      "Rep connected automated reminders to the buyer's stated completion-rate goal.",
      "Budget concern was acknowledged and clarified before pricing discussion.",
    ],
    coaching: [
      "Trim product setup explanation to keep buyer participation above 40%.",
      "Use the buyer's completion-rate language in the recap email.",
    ],
  },
  {
    id: "call-003",
    rep: "Alex Kennedy",
    account: "Orana Manufacturing",
    stage: "Qualification",
    date: "Jun 15, 2026",
    nextStepSet: false,
    discoveryQuality: 4,
    objectionHandling: 3,
    valueArticulation: 4,
    repTalkPercent: 55,
    reviewStatus: "Needs Review",
    reviewReason: "No dated next step despite named decision participants.",
    managerNote: "",
    evidence: [
      "Prospect named EHS manager and plant manager as decision participants.",
      "Timeline was discussed, but no meeting date or named owner was confirmed.",
      "Rep answered integration concern but did not confirm whether it was resolved.",
    ],
    coaching: [
      "End with a dated next step that includes both decision participants.",
      "After responding to integration concerns, ask the buyer to confirm fit.",
    ],
  },
  {
    id: "call-004",
    rep: "Kasary Central",
    account: "Crestview 220",
    stage: "Discovery",
    date: "Jun 14, 2026",
    nextStepSet: true,
    discoveryQuality: 4,
    objectionHandling: 3,
    valueArticulation: 3,
    repTalkPercent: 44,
    reviewStatus: "Dismissed",
    reviewReason: "Reviewed; acceptable call with low coaching urgency.",
    managerNote: "No coaching required this week.",
    evidence: [
      "Rep surfaced training completion gaps across two locations.",
      "Prospect agreed to send current spreadsheet process before Friday.",
      "Value message stayed general and did not reuse the buyer's risk language.",
    ],
    coaching: [
      "Mirror the buyer's own risk terms when positioning the solution.",
      "Ask one follow-up question after each stated pain before moving on.",
    ],
  },
  {
    id: "call-005",
    rep: "Rickey East",
    account: "Allied Technologies",
    stage: "Negotiation",
    date: "Jun 13, 2026",
    nextStepSet: false,
    discoveryQuality: 3,
    objectionHandling: 2,
    valueArticulation: 2,
    repTalkPercent: 72,
    reviewStatus: "Needs Review",
    reviewReason: "High rep talk time, unresolved workload objection, and no next step.",
    managerNote: "",
    evidence: [
      "Prospect raised implementation workload twice without a clear response.",
      "Rep talked through feature coverage for six minutes before asking a question.",
      "No owner, date, or mutual action was confirmed at close.",
    ],
    coaching: [
      "Pause after workload concerns and clarify the actual resourcing blocker.",
      "Use a mutual action plan close before ending the call.",
    ],
  },
  {
    id: "call-007",
    rep: "Rickey East",
    account: "MetroFab Systems",
    stage: "Proposal/Quote",
    date: "Jun 11, 2026",
    nextStepSet: true,
    discoveryQuality: 4,
    objectionHandling: 3,
    valueArticulation: 4,
    repTalkPercent: 58,
    reviewStatus: "Reviewed",
    reviewReason: "Implementation concern surfaced; manager should confirm response quality.",
    managerNote: "Reviewed; good recovery but needs stronger confirmation close.",
    evidence: [
      "Prospect agreed to a pricing review with finance and operations on Jun 24.",
      "Rep clarified that missed refresher training was delaying two plant audits.",
      "Implementation workload concern was acknowledged, but the confirmation close was soft.",
    ],
    coaching: [
      "Confirm the stakeholder list before sending the pricing review agenda.",
      "Use the plant-audit delay as the opening value anchor in the follow-up.",
    ],
  },
  {
    id: "call-008",
    rep: "Rickey East",
    account: "Northstar Logistics",
    stage: "Discovery",
    date: "Jun 10, 2026",
    nextStepSet: true,
    discoveryQuality: 4,
    objectionHandling: 4,
    valueArticulation: 4,
    repTalkPercent: 49,
    reviewStatus: "Coached",
    reviewReason: "Good discovery example with quantifiable buyer pain.",
    managerNote: "Coached Rickey to reuse the six-hours-per-site metric in recap.",
    evidence: [
      "Prospect quantified supervisor follow-up at six hours per site each month.",
      "Rep connected automated escalation to the buyer's stated compliance goal.",
      "Next workshop with the safety director was set for Jun 21 at 9 AM.",
    ],
    coaching: [
      "Ask one more question about cost exposure before moving into workflow mapping.",
      "Carry the six-hours-per-site metric into the executive recap.",
    ],
  },
  {
    id: "call-006",
    rep: "Bill West",
    account: "TyrellCorp",
    stage: "Discovery",
    date: "Jun 12, 2026",
    nextStepSet: true,
    discoveryQuality: 3,
    objectionHandling: 4,
    valueArticulation: 4,
    repTalkPercent: 31,
    reviewStatus: "Needs Review",
    reviewReason: "Low rep talk time may indicate missed value articulation opportunity.",
    managerNote: "",
    evidence: [
      "Rep let the buyer describe current audit-prep workflow in detail.",
      "Concern about user adoption was clarified and answered with rollout examples.",
      "Next call with safety director was set for Jun 23 at 10 AM.",
    ],
    coaching: [
      "Add one more quantification question after the buyer describes workflow pain.",
      "Balance listening with a concise recap of the strongest value point.",
    ],
  },
];

const scoreKeys = ["discoveryQuality", "objectionHandling", "valueArticulation"];

export const reviewStatuses = [
  {
    key: "Needs Review",
    label: "Needs Review",
    tone: "risk",
    description: "AI flagged the call and manager has not reviewed it.",
  },
  {
    key: "Reviewed",
    label: "Reviewed",
    tone: "info",
    description: "Manager reviewed the call and no coaching action is pending.",
  },
  {
    key: "Coached",
    label: "Coached",
    tone: "good",
    description: "Manager added coaching guidance or action.",
  },
  {
    key: "Dismissed",
    label: "Dismissed",
    tone: "neutral",
    description: "Manager reviewed and dismissed the call as low coaching priority.",
  },
];

export const voiceCallRecords = {
  "call-001": {
    voiceCallNumber: "VC-00007536",
    phoneNumber: "+17145550112",
    callStarted: "6/17/2026, 10:12 AM",
    callDuration: "00:18:42",
    language: "English",
  },
  "call-002": {
    voiceCallNumber: "VC-00007537",
    phoneNumber: "+19495550164",
    callStarted: "6/16/2026, 2:45 PM",
    callDuration: "00:22:18",
    language: "English",
  },
  "call-003": {
    voiceCallNumber: "VC-00007538",
    phoneNumber: "+13105550187",
    callStarted: "6/15/2026, 9:31 AM",
    callDuration: "00:16:05",
    language: "English",
  },
  "call-004": {
    voiceCallNumber: "VC-00007539",
    phoneNumber: "+16195550108",
    callStarted: "6/14/2026, 11:08 AM",
    callDuration: "00:13:24",
    language: "English",
  },
  "call-005": {
    voiceCallNumber: "VC-00007540",
    phoneNumber: "+13032288752",
    callStarted: "6/13/2026, 4:11 PM",
    callDuration: "00:15:56",
    language: "English",
  },
  "call-006": {
    voiceCallNumber: "VC-00007541",
    phoneNumber: "+17205550129",
    callStarted: "6/12/2026, 3:04 PM",
    callDuration: "00:19:17",
    language: "English",
  },
  "call-007": {
    voiceCallNumber: "VC-00007542",
    phoneNumber: "+15105550177",
    callStarted: "6/11/2026, 1:22 PM",
    callDuration: "00:20:38",
    language: "English",
  },
  "call-008": {
    voiceCallNumber: "VC-00007543",
    phoneNumber: "+14085550123",
    callStarted: "6/10/2026, 9:48 AM",
    callDuration: "00:17:02",
    language: "English",
  },
};

const defaultTranscript = [
  {
    speaker: "Speaker 1",
    time: "00:00",
    text: "Hi, this is Ali. Sorry I missed your call, but leave me a message and I'll talk to you as soon as I can. Have a great day.",
  },
  {
    speaker: "Speaker 2",
    time: "00:43",
    text: "Good evening, this is Nick from Novara Flex, formerly EPA Flex, reaching out in regards to an inquiry.",
  },
  {
    speaker: "Speaker 2",
    time: "00:53",
    text: "I see that you had been trying to get a hold of our AR department in regard to the agreement renewal and follow-up items.",
  },
  {
    speaker: "Speaker 2",
    time: "01:19",
    text: "You can reach me at 303-228-8752.",
  },
];

export function getTalkListenFlag(repTalkPercent) {
  if (repTalkPercent > 65) {
    return {
      level: "High rep talk time",
      tone: "warning",
      message: "Rep dominated the call; coach for shorter explanations and more buyer questions.",
    };
  }

  if (repTalkPercent < 35) {
    return {
      level: "Low rep talk time",
      tone: "info",
      message: "Buyer dominated the call; coach for clearer recap and value framing.",
    };
  }

  return {
    level: "Balanced",
    tone: "success",
    message: "Talk time is in the preferred coaching band.",
  };
}

export function getCallById(id) {
  return calls.find((call) => call.id === id);
}

export function getReviewStatusSummary(sourceCalls = calls) {
  const countFor = (status) => sourceCalls.filter((call) => call.reviewStatus === status).length;
  const reviewed = countFor("Reviewed");
  const coached = countFor("Coached");
  const dismissed = countFor("Dismissed");
  const completedReviews = reviewed + coached + dismissed;

  return {
    totalCalls: sourceCalls.length,
    needsReview: countFor("Needs Review"),
    reviewed,
    coached,
    dismissed,
    completedReviews,
    completionRate: Math.round((completedReviews / sourceCalls.length) * 100),
  };
}

export function getCallsByReviewStatus(status) {
  return calls.filter((call) => call.reviewStatus === status);
}

export function getVoiceCallRecord(id) {
  const call = getCallById(id);
  if (!call) return undefined;

  return {
    call,
    ...voiceCallRecords[id],
    relatedRecord: {
      type: "Account",
      name: call.account,
      secondary: call.stage,
    },
    transcript: defaultTranscript,
    managerCoaching: {
      status: call.reviewStatus,
      reason: call.reviewReason,
      note: call.managerNote,
      recommendedAction: call.coaching[0],
    },
  };
}

export function getRepExperienceSummary(repName) {
  const rep = getRepSummary(repName);
  const openCoachingItems = rep.calls.filter((call) => call.reviewStatus === "Needs Review");
  const managerFeedback = rep.calls.filter((call) => call.reviewStatus === "Coached" || call.managerNote);
  const practiceSource = openCoachingItems[0] || rep.calls[0];
  const approvedResponse = {
    title: "Implementation workload objection",
    body:
      "Acknowledge the workload concern, clarify the actual resourcing blocker, respond with a phased rollout path, then confirm the next mutual action with owner and date.",
  };
  const skillFocus = [
    {
      metric: "Objection handling",
      current: practiceSource.objectionHandling,
      target: 4,
      action: "Use acknowledge, clarify, respond, confirm before moving back to features.",
    },
    {
      metric: "Next-step clarity",
      current: practiceSource.nextStepSet ? 1 : 0,
      target: 1,
      action: "Close with owner, calendar date, time, and mutual action.",
    },
    {
      metric: "Talk-listen ratio",
      current: practiceSource.repTalkPercent,
      target: 55,
      action: "Pause after concerns and ask one follow-up question before explaining.",
    },
  ];
  const nextBestActions = [
    {
      label: "Review priority call",
      detail: `${practiceSource.account} needs review before the next customer touch.`,
      callId: practiceSource.id,
      tone: "risk",
    },
    {
      label: "Practice objection response",
      detail: "Run the workload-objection scenario using the approved response flow.",
      callId: practiceSource.id,
      tone: "warning",
    },
    {
      label: "Use approved response",
      detail: "Copy the manager-approved response pattern into the next recap.",
      callId: practiceSource.id,
      tone: "good",
    },
  ];

  return {
    rep: repName,
    averageScore: rep.averageScore,
    callCount: rep.callCount,
    openCoachingItems,
    managerFeedback,
    scoreTrend: rep.calls.map((call) => ({
      id: call.id,
      account: call.account,
      date: call.date,
      score: getCallScore(call),
      status: call.reviewStatus,
      talk: call.repTalkPercent,
    })),
    nextBestActions,
    approvedResponse,
    skillFocus,
    practiceScenario: {
      title: "Practice objection handling",
      account: practiceSource.account,
      prompt: practiceSource.coaching[0],
      focus: practiceSource.reviewReason,
      approvedResponse: approvedResponse.body,
    },
  };
}

export function getCallScore(call) {
  const total = scoreKeys.reduce((sum, key) => sum + call[key], 0);
  return Math.round((total / (scoreKeys.length * 5)) * 100);
}

export function getRepSummary(repName) {
  const repCalls = calls.filter((call) => call.rep === repName);
  const count = repCalls.length || 1;
  const nextSteps = repCalls.filter((call) => call.nextStepSet).length;
  const scoreTotal = repCalls.reduce((sum, call) => sum + getCallScore(call), 0);
  const talkTotal = repCalls.reduce((sum, call) => sum + call.repTalkPercent, 0);

  return {
    rep: repName,
    callCount: repCalls.length,
    nextStepRate: Math.round((nextSteps / count) * 100),
    averageScore: Math.round(scoreTotal / count),
    averageRepTalkPercent: Math.round(talkTotal / count),
    calls: repCalls,
  };
}

export function getDashboardSummary() {
  const totalCalls = calls.length;
  const firmNextSteps = calls.filter((call) => call.nextStepSet).length;
  const averageFor = (key) =>
    Number((calls.reduce((sum, call) => sum + call[key], 0) / totalCalls).toFixed(1));
  const reps = [...new Set(calls.map((call) => call.rep))].map(getRepSummary);

  return {
    totalCalls,
    firmNextStepRate: Math.round((firmNextSteps / totalCalls) * 100),
    averageDiscovery: averageFor("discoveryQuality"),
    averageObjectionHandling: averageFor("objectionHandling"),
    averageValueArticulation: averageFor("valueArticulation"),
    averageScore: Math.round(calls.reduce((sum, call) => sum + getCallScore(call), 0) / totalCalls),
    reps,
    priorityCalls: [...calls].sort((left, right) => getPriorityScore(right) - getPriorityScore(left)),
  };
}

function getPriorityScore(call) {
  const missingNextStep = call.nextStepSet ? 0 : 35;
  const scoreGap = 100 - getCallScore(call);
  const talkFlag = getTalkListenFlag(call.repTalkPercent).tone === "success" ? 0 : 15;
  return missingNextStep + scoreGap + talkFlag;
}
