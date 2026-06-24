import {
  calls,
  getCallById,
  getCallScore,
  getDashboardSummary,
  getRepExperienceSummary,
  getRepSummary,
  getReviewStatusSummary,
  getTalkListenFlag,
  getVoiceCallRecord,
  metricDefinitions,
} from "./data.mjs?v=20260622-rep-experience";

const app = document.querySelector("#app");
const summary = getDashboardSummary();

let selectedCallId = null;
let selectedRep = null;
let activeView = "dashboard";
let activeVoiceCallId = null;

function render() {
  app.innerHTML = `
    <div class="sfdc-shell">
      ${renderTopBar()}
      ${activeView === "voice-call" ? renderVoiceCallRecordPage() : activeView === "rep-view" ? renderRepExperiencePage() : renderDashboardView()}
      ${renderUtilityBar()}
      <div class="toast" id="toast" role="status">Dashboard refreshed</div>
    </div>
  `;

  bindEvents();
}

function renderDashboardView() {
  return `
    ${renderDashboardHeader()}
    <main class="dashboard-grid" aria-label="Sales call coaching dashboard">
      ${renderScoreCard()}
      ${renderReviewStatusCard()}
      ${renderNextStepCard()}
      ${renderTalkListenCard()}
      ${renderBreakdownCard()}
      ${renderPriorityTable()}
      ${renderRecentCalls()}
    </main>
    ${renderInspector()}
  `;
}

function renderTopBar() {
  return `
    <header class="topbar">
      <div class="cloud-mark global-cloud" aria-label="Salesforce">
        <span></span><span></span><span></span>
      </div>
      <label class="global-search">
        ${searchIcon()}
        <input type="search" value="" placeholder="Search..." />
      </label>
      <div class="global-actions" aria-label="Global actions">
        ${iconButton("Guidance", botIcon())}
        <button class="favorite-control" title="Favorites" aria-label="Favorites">${starIcon()} ${chevronDownIcon()}</button>
        ${iconButton("Create", plusIcon())}
        ${iconButton("Trailhead", trailheadIcon())}
        ${iconButton("Help", questionIcon())}
        ${iconButton("Setup", gearIcon())}
        <button class="notification-button" title="Notifications" aria-label="Notifications">${bellIcon()}<span>13</span></button>
        <button class="avatar" title="User profile" aria-label="User profile">MP</button>
      </div>
    </header>
    <nav class="workspace-tabs" aria-label="Workspace navigation">
      <div class="workspace-app">
        <button class="launcher" title="App Launcher" aria-label="App Launcher">
          ${Array.from({ length: 9 }, () => "<span></span>").join("")}
        </button>
        <strong>Sales Coaching Dashboard</strong>
      </div>
      <button class="workspace-tab">
        <span>Dashboards</span>
        ${chevronDownIcon()}
      </button>
      <button class="workspace-tab active">
        <span class="tab-icon">${dashboardIcon()}</span>
        <span>Sales Coaching Dashboard</span>
        ${chevronDownIcon()}
        ${closeIcon()}
      </button>
    </nav>
  `;
}

function renderDashboardHeader() {
  return `
    <section class="dashboard-header">
      <div class="dashboard-title">
        <div class="dashboard-icon">${dashboardIcon()}</div>
        <div>
          <div class="eyebrow">Dashboard</div>
          <h1>Sales Coaching Dashboard</h1>
          <p>As of Jun 19, 2026, 8:32 AM · Viewing as Mike Patchen</p>
        </div>
      </div>
      <div class="header-actions">
        <button class="action-button" data-open-rep-view="Rickey East">Rep View</button>
        <button class="action-button">${plusIcon()} Follow</button>
        ${iconButton("Share dashboard", shareIcon(), "soft")}
        <button class="action-button" data-refresh>${refreshIcon()} Refresh</button>
        <button class="action-button">Edit</button>
        <button class="action-button">Subscribe</button>
        <button class="action-button compact">${chevronDownIcon()}</button>
      </div>
    </section>
  `;
}

function renderScoreCard() {
  return `
    <section class="card score-card">
      ${cardHeader("Overall Call Coaching Score")}
      <div class="score-layout">
        <div class="radial" style="--score:${summary.averageScore}">
          <span>${summary.averageScore}</span>
          <small>/100</small>
        </div>
        <div class="score-copy">
          <p>Static sample across ${summary.totalCalls} recent calls.</p>
          <dl>
            <div><dt>Firm next steps</dt><dd>${summary.firmNextStepRate}%</dd></div>
            <div><dt>Discovery avg</dt><dd>${summary.averageDiscovery}/5</dd></div>
            <div><dt>Objection avg</dt><dd>${summary.averageObjectionHandling}/5</dd></div>
          </dl>
        </div>
      </div>
      <p class="card-question">Which calls need the clearest coaching next?</p>
      <button class="report-link" data-open-call="${summary.priorityCalls[0].id}">View highest-priority call</button>
    </section>
  `;
}

function renderReviewStatusCard() {
  const review = getReviewStatusSummary();
  return `
    <section class="card review-card">
      ${cardHeader("Manager Review Status")}
      <div class="review-meter">
        <strong>${review.completionRate}%</strong>
        <span>review completion</span>
      </div>
      <div class="review-grid">
        ${reviewMetric("Needs Review", review.needsReview, "risk")}
        ${reviewMetric("Reviewed", review.reviewed, "info")}
        ${reviewMetric("Coached", review.coached, "good")}
        ${reviewMetric("Dismissed", review.dismissed, "neutral")}
      </div>
      <p class="card-question">Which calls still need manager review?</p>
      <button class="report-link" data-open-call="${summary.priorityCalls[0].id}">Open top review priority</button>
      <button class="report-link secondary-link" data-open-rep-view="Rickey East">Preview rep coaching view</button>
    </section>
  `;
}

function renderNextStepCard() {
  return `
    <section class="card next-step-card">
      ${cardHeader("Next-Step Clarity by Rep")}
      <div class="bar-list">
        ${summary.reps.map((rep) => `
          <button class="bar-row" data-open-rep="${rep.rep}">
            <span>${rep.rep}</span>
            <div class="bar-track"><span style="width:${rep.nextStepRate}%"></span></div>
            <strong>${rep.nextStepRate}%</strong>
          </button>
        `).join("")}
      </div>
      <p class="card-question">Firm next step set with date, time, and owner?</p>
      <button class="report-link" data-open-rep="${summary.reps[0].rep}">View rep summary</button>
    </section>
  `;
}

function renderBreakdownCard() {
  const rows = [
    ["Discovery quality", "averageDiscovery", "#032d60"],
    ["Objection handling", "averageObjectionHandling", "#2e844a"],
    ["Value articulation", "averageValueArticulation", "#00a1b2"],
  ];
  const repColors = ["#1b96ff", "#2e844a", "#706eec", "#fe9339"];

  return `
    <section class="card breakdown-card">
      ${cardHeader("Coaching Score Breakdown")}
      <div class="stacked-chart" aria-label="Average scores by coaching metric">
        ${rows.map(([label, key, color]) => `
          <div class="metric-row">
            <span>${label}</span>
            <div class="scale">
              <i style="width:${summary[key] * 20}%; background:${color}"></i>
            </div>
            <strong>${summary[key]}/5</strong>
          </div>
        `).join("")}
      </div>
      <div class="mini-bars">
        ${summary.reps.map((rep, index) => `
          <button class="rep-score-tile" style="--tile-color:${repColors[index % repColors.length]}; --tile-score:${rep.averageScore}%;" data-open-rep="${rep.rep}">
            <span>${rep.rep}</span>
            <strong>${rep.averageScore}</strong>
            <em>Avg coaching score</em>
            <i></i>
          </button>
        `).join("")}
      </div>
      <p class="card-question">Where is coaching value concentrated?</p>
    </section>
  `;
}

function renderTalkListenCard() {
  return `
    <section class="card talk-card">
      ${cardHeader("Talk-Listen Ratio Flags")}
      <div class="donut-wrap">
        <div class="donut" aria-label="Talk-listen mix"></div>
        <ul class="legend-list">
          ${calls.map((call) => {
            const flag = getTalkListenFlag(call.repTalkPercent);
            return `<li><span class="${flag.tone}"></span>${call.rep}: ${call.repTalkPercent}%</li>`;
          }).join("")}
        </ul>
      </div>
      <p class="card-question">Surface as a flag, not pass/fail.</p>
      <button class="report-link" data-open-call="call-005">View talk-time concern</button>
    </section>
  `;
}

function renderPriorityTable() {
  return `
    <section class="card table-card priority-card">
      ${cardHeader("Coaching Priorities")}
      <table>
        <thead>
          <tr>
            <th>Rep</th>
            <th>Account</th>
            <th>Review</th>
            <th>Next Step</th>
            <th>Score</th>
            <th>Talk</th>
          </tr>
        </thead>
        <tbody>
          ${summary.priorityCalls.slice(0, 5).map(renderCallRow).join("")}
        </tbody>
      </table>
      <p class="card-question">Ranked by missing next step, score gap, and talk-time flag.</p>
    </section>
  `;
}

function renderRecentCalls() {
  return `
    <section class="card table-card recent-card">
      ${cardHeader("Recent Calls")}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Account</th>
            <th>Stage</th>
            <th>Rep</th>
            <th>Review</th>
            <th>Discovery</th>
            <th>Objection</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          ${calls.map((call) => `
            <tr data-open-call="${call.id}">
              <td>${call.date}</td>
              <td><button class="table-link">${call.account}</button></td>
              <td>${call.stage}</td>
              <td>${call.rep}</td>
              <td>${reviewStatusPill(call.reviewStatus)}</td>
              <td>${scorePill(call.discoveryQuality)}</td>
              <td>${scorePill(call.objectionHandling)}</td>
              <td>${scorePill(call.valueArticulation)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </section>
  `;
}

function renderCallRow(call) {
  const flag = getTalkListenFlag(call.repTalkPercent);
  return `
    <tr data-open-call="${call.id}">
      <td>${call.rep}</td>
      <td><button class="table-link">${call.account}</button></td>
      <td>${reviewStatusPill(call.reviewStatus)}</td>
      <td><span class="status ${call.nextStepSet ? "good" : "risk"}">${call.nextStepSet ? "Yes" : "No"}</span></td>
      <td>${getCallScore(call)}</td>
      <td><span class="status ${flag.tone}">${call.repTalkPercent}%</span></td>
    </tr>
  `;
}

function renderInspector() {
  const call = selectedCallId ? getCallById(selectedCallId) : null;
  const rep = selectedRep ? getRepSummary(selectedRep) : null;
  const openClass = call || rep ? "open" : "";

  if (rep && !call) {
    return `
      <aside class="inspector ${openClass}" aria-label="Rep drilldown">
        ${inspectorTop("Rep Coaching Summary", rep.rep)}
        <div class="inspector-metrics">
          ${metricBox("Calls", rep.callCount)}
          ${metricBox("Avg score", rep.averageScore)}
          ${metricBox("Next steps", `${rep.nextStepRate}%`)}
          ${metricBox("Rep talk", `${rep.averageRepTalkPercent}%`)}
        </div>
        <h3>Recent Calls</h3>
        <div class="call-stack">
          ${rep.calls.map((item) => `
            <button data-open-call="${item.id}">
              <strong>${item.account}</strong>
              <span>${item.stage} - Score ${getCallScore(item)}</span>
            </button>
          `).join("")}
        </div>
      </aside>
    `;
  }

  return `
    <aside class="inspector ${openClass}" aria-label="Call drilldown">
      ${call ? renderCallInspector(call) : ""}
    </aside>
  `;
}

function renderCallInspector(call) {
  const flag = getTalkListenFlag(call.repTalkPercent);
  return `
    ${inspectorTop("Call Coaching Detail", call.account)}
    <div class="record-meta">
      <span>${call.rep}</span>
      <span>${call.stage}</span>
      <span>${call.date}</span>
    </div>
    <div class="inspector-metrics">
      ${metricBox("Score", getCallScore(call))}
      ${metricBox("Next step", call.nextStepSet ? "Yes" : "No")}
      ${metricBox("Talk", `${call.repTalkPercent}%`)}
      ${metricBox("Review", call.reviewStatus)}
    </div>
    <div class="review-action-panel">
      <div>
        <span>Manager review status</span>
        ${reviewStatusPill(call.reviewStatus)}
      </div>
      <p>${call.reviewReason}</p>
      <button class="action-button" data-open-voice-call="${call.id}">${phoneIcon()} Open Voice Call Record</button>
    </div>
    <h3>Metric Evidence</h3>
    <div class="rubric-list">
      ${metricDefinitions.slice(0, 4).map((metric) => `
        <div>
          <span>${metric.label}</span>
          <strong>${metric.key === "nextStepSet" ? (call.nextStepSet ? "Y" : "N") : `${call[metric.key]}/5`}</strong>
        </div>
      `).join("")}
    </div>
    <h3>Evidence Snippets</h3>
    <ul class="evidence-list">
      ${call.evidence.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <h3>Coaching Recommendations</h3>
    <ul class="coach-list">
      ${call.coaching.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <div class="flag-note ${flag.tone}">${flag.message}</div>
  `;
}

function inspectorTop(label, title) {
  return `
    <div class="inspector-top">
      <div>
        <span>${label}</span>
        <h2>${title}</h2>
      </div>
      <button class="icon-button" data-close-inspector title="Close panel" aria-label="Close panel">${closeIcon()}</button>
    </div>
  `;
}

function renderVoiceCallRecordPage() {
  const voiceCall = getVoiceCallRecord(activeVoiceCallId || "call-005");
  if (!voiceCall) {
    activeView = "dashboard";
    activeVoiceCallId = null;
    return renderDashboardView();
  }

  const call = voiceCall.call;
  const flag = getTalkListenFlag(call.repTalkPercent);
  return `
    <main class="voice-record-page" aria-label="Salesforce voice call record">
      <aside class="voice-left-panel">
        <section class="voice-side-card">
          <div class="side-title">${listIcon()} <strong>Actions & Recommendations</strong></div>
          <div class="side-tabs"><button class="active">Actions</button><button>History</button></div>
          <button class="side-add">Add</button>
          <div class="empty-illustration">
            <div class="balloon"></div>
            <div class="mountains"></div>
          </div>
          <p>You don't have any actions yet. Add an action to get started.</p>
        </section>
        <section class="voice-side-card call-notes">
          <div class="side-title">${phoneIcon()} <strong>Call Notes</strong></div>
          <label>Call Resolution</label>
          <div class="note-line"></div>
          <label>Description</label>
          <div class="note-line"></div>
        </section>
      </aside>

      <section class="voice-main-panel">
        <div class="voice-record-header">
          <div class="voice-title">
            <div class="voice-icon">${phoneIcon()}</div>
            <div>
              <span>Voice Call</span>
              <h1>${voiceCall.phoneNumber}</h1>
            </div>
          </div>
          <div class="voice-actions">
            <button>New Note</button>
            <button>Edit</button>
            <button>Share Voice Call</button>
            <button>${chevronDownIcon()}</button>
          </div>
          <dl class="voice-fields">
            <div><dt>Related Record</dt><dd><button class="table-link">${voiceCall.relatedRecord.name}</button></dd></div>
            <div><dt>Call Started</dt><dd>${voiceCall.callStarted}</dd></div>
            <div><dt>Call Duration</dt><dd>${voiceCall.callDuration}</dd></div>
            <div><dt>Language</dt><dd>${voiceCall.language}</dd></div>
          </dl>
        </div>

        <div class="audio-card">
          <div class="audio-card-head">
            <h2>Call Audio Player</h2>
            <button class="action-button">${sparkleIcon()} Explore Conversation</button>
          </div>
          <div class="participants">
            <strong>Participants</strong>
            <span class="speaker-one"></span> Speaker 1
            <span class="speaker-two"></span> Speaker 2
          </div>
          <div class="audio-player">
            <div class="speaker-track speaker-track-one"></div>
            <div class="speaker-track speaker-track-two"></div>
            <div class="audio-controls">${playIcon()} <span>15s</span> ${refreshIcon()} <strong>00:00/01:24</strong><span>1x</span>${volumeIcon()}</div>
          </div>
          <div class="voice-analysis-row">
            <div>
              <h3>Call Stats</h3>
              <p>${flag.level}</p>
              <small>${flag.message}</small>
            </div>
            <div>
              <h3>Mentions</h3>
              <p>${call.reviewReason}</p>
            </div>
            <div>
              <h3>Actions</h3>
              <button class="icon-button soft">${commentIcon()}</button>
              <button class="icon-button soft">${linkIcon()}</button>
            </div>
          </div>
        </div>

        <div class="manager-coaching-card">
          <div class="manager-card-head">
            <div>
              <span>Manager Coaching</span>
              <h2>${call.account}</h2>
            </div>
            ${reviewStatusPill(call.reviewStatus)}
          </div>
          <div class="manager-grid">
            ${metricBox("Score", getCallScore(call))}
            ${metricBox("Discovery", `${call.discoveryQuality}/5`)}
            ${metricBox("Objection", `${call.objectionHandling}/5`)}
            ${metricBox("Value", `${call.valueArticulation}/5`)}
          </div>
          <div class="manager-note">
            <strong>Manager note</strong>
            <p>${call.managerNote || "No manager note yet. Use the actions below to mark review progress for the demo."}</p>
          </div>
          <div class="manager-actions">
            <button data-set-review-status="Reviewed" data-call-id="${call.id}">Mark Reviewed</button>
            <button data-set-review-status="Coached" data-call-id="${call.id}">Mark Coached</button>
            <button data-set-review-status="Dismissed" data-call-id="${call.id}">Dismiss</button>
            <button data-back-dashboard>Back to Dashboard</button>
          </div>
        </div>
      </section>

      <aside class="transcript-panel">
        <div class="transcript-tabs"><button class="active">Transcript</button><button>More${chevronDownIcon()}</button></div>
        ${voiceCall.transcript.map((line) => `
          <div class="transcript-line">
            <strong>${line.speaker} <span>${line.time}</span></strong>
            <p>${line.text}</p>
          </div>
        `).join("")}
      </aside>
    </main>
  `;
}

function renderRepExperiencePage() {
  const repExperience = getRepExperienceSummary("Rickey East");
  const priorityCall = repExperience.openCoachingItems[0] || repExperience.scoreTrend[0];

  return `
    <main class="rep-experience-page" aria-label="Sales rep coaching experience">
      <section class="rep-command-center">
        <div class="rep-identity">
          <span>My Call Coaching</span>
          <h1>${repExperience.rep}</h1>
          <p>Personal workspace for manager feedback, call evidence, approved responses, and practice before the next customer conversation.</p>
        </div>
        <div class="rep-hero-actions">
          <button class="action-button" data-back-dashboard>Back to Manager Dashboard</button>
          <button class="action-button primary-action" data-open-voice-call="${priorityCall.id}">${phoneIcon()} Open Priority Voice Call</button>
        </div>
      </section>

      <section class="rep-summary-grid" aria-label="Rep coaching summary">
        ${metricBox("Average score", repExperience.averageScore)}
        ${metricBox("Recent calls", repExperience.callCount)}
        ${metricBox("Open coaching", repExperience.openCoachingItems.length)}
        ${metricBox("Manager feedback", repExperience.managerFeedback.length)}
      </section>

      <section class="rep-workspace-grid">
        <div class="rep-main-column">
          <section class="rep-panel rep-queue-panel">
            <div class="rep-section-header">
              <div>
                <span>Today</span>
                <h2>My Coaching Queue</h2>
              </div>
              <strong>${repExperience.openCoachingItems.length} open</strong>
            </div>
            <div class="rep-call-list">
              ${repExperience.openCoachingItems.map(renderRepQueueCard).join("")}
            </div>
          </section>

          <section class="rep-panel rep-feedback-panel">
            <div class="rep-section-header">
              <div>
                <span>Manager Feedback</span>
                <h2>What to Carry Forward</h2>
              </div>
              <strong>${repExperience.managerFeedback.length} notes</strong>
            </div>
            <div class="rep-feedback-list">
              ${repExperience.managerFeedback.map(renderRepFeedbackCard).join("")}
            </div>
          </section>
        </div>

        <aside class="rep-side-column">
          <section class="rep-panel rep-next-actions-panel">
            <div class="rep-section-header">
              <div>
                <span>Next Best Actions</span>
                <h2>Recommended Work</h2>
              </div>
              ${sparkleIcon()}
            </div>
            <div class="rep-action-list">
              ${repExperience.nextBestActions.map(renderRepActionItem).join("")}
            </div>
          </section>

          <section class="rep-panel rep-trend-panel">
            <div class="rep-section-header">
              <div>
                <span>Progress</span>
                <h2>Recent Call Trend</h2>
              </div>
            </div>
            <div class="rep-trend-list">
              ${repExperience.scoreTrend.map(renderRepTrendItem).join("")}
            </div>
          </section>

          <section class="rep-panel practice-panel">
            <div class="rep-section-header">
              <div>
                <span>Practice</span>
                <h2>${repExperience.practiceScenario.title}</h2>
              </div>
            </div>
            <p>${repExperience.practiceScenario.focus}</p>
            <div class="practice-prompt">${repExperience.practiceScenario.prompt}</div>
            <div class="approved-response">
              <span>Approved Response</span>
              <strong>${repExperience.approvedResponse.title}</strong>
              <p>${repExperience.approvedResponse.body}</p>
            </div>
            <button class="action-button primary-action">${sparkleIcon()} Launch Practice Scenario</button>
          </section>
        </aside>
      </section>

      <section class="rep-panel rep-skill-panel">
        <div class="rep-section-header">
          <div>
            <span>Scorecard Focus</span>
            <h2>How to Improve the Next Call</h2>
          </div>
        </div>
        <div class="rep-skill-grid">
          ${repExperience.skillFocus.map(renderRepSkillFocus).join("")}
        </div>
      </section>
    </main>
  `;
}

function renderRepQueueCard(call) {
  return `
    <button class="rep-call-card priority" data-open-voice-call="${call.id}">
      <div>
        <strong>${call.account}</strong>
        <span>${call.stage} · ${call.date}</span>
      </div>
      ${reviewStatusPill(call.reviewStatus)}
      <p>${call.reviewReason}</p>
      <div class="rep-card-metrics">
        ${metricBox("Score", getCallScore(call))}
        ${metricBox("Talk", `${call.repTalkPercent}%`)}
        ${metricBox("Objection", `${call.objectionHandling}/5`)}
      </div>
    </button>
  `;
}

function renderRepFeedbackCard(call) {
  return `
    <button class="rep-call-card feedback" data-open-voice-call="${call.id}">
      <div>
        <strong>${call.account}</strong>
        <span>${call.stage} · ${call.date}</span>
      </div>
      ${reviewStatusPill(call.reviewStatus)}
      <p>${call.managerNote || call.coaching[0]}</p>
      <em>${call.evidence[0]}</em>
    </button>
  `;
}

function renderRepActionItem(action, index) {
  return `
    <button class="rep-action-item ${action.tone}" data-open-voice-call="${action.callId}">
      <span>${index + 1}</span>
      <strong>${action.label}</strong>
      <p>${action.detail}</p>
    </button>
  `;
}

function renderRepTrendItem(item) {
  return `
    <button class="rep-trend-item" style="--trend-score:${item.score}%;" data-open-voice-call="${item.id}">
      <div>
        <strong>${item.account}</strong>
        <span>${item.date} · ${item.status}</span>
      </div>
      <div class="rep-trend-bar"><i></i></div>
      <b>${item.score}</b>
    </button>
  `;
}

function renderRepSkillFocus(item) {
  const value = item.metric === "Talk-listen ratio" ? `${item.current}%` : item.metric === "Next-step clarity" ? (item.current ? "Set" : "Missing") : `${item.current}/5`;
  return `
    <div class="rep-skill-card">
      <span>${item.metric}</span>
      <strong>${value}</strong>
      <p>${item.action}</p>
    </div>
  `;
}

function renderUtilityBar() {
  return `
    <footer class="utility-bar">
      <button>${phoneIcon()} Phone</button>
      <button>${macroIcon()} Macros</button>
    </footer>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-open-call]").forEach((element) => {
    element.addEventListener("click", () => {
      selectedCallId = element.dataset.openCall;
      selectedRep = null;
      render();
    });
  });

  document.querySelectorAll("[data-open-rep]").forEach((element) => {
    element.addEventListener("click", () => {
      selectedRep = element.dataset.openRep;
      selectedCallId = null;
      render();
    });
  });

  document.querySelectorAll("[data-close-inspector]").forEach((element) => {
    element.addEventListener("click", () => {
      selectedCallId = null;
      selectedRep = null;
      render();
    });
  });

  document.querySelector("[data-refresh]")?.addEventListener("click", () => {
    const toast = document.querySelector("#toast");
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 1600);
  });

  document.querySelectorAll("[data-open-voice-call]").forEach((element) => {
    element.addEventListener("click", () => {
      activeView = "voice-call";
      activeVoiceCallId = element.dataset.openVoiceCall;
      selectedCallId = null;
      selectedRep = null;
      render();
    });
  });

  document.querySelectorAll("[data-back-dashboard]").forEach((element) => {
    element.addEventListener("click", () => {
      activeView = "dashboard";
      activeVoiceCallId = null;
      render();
    });
  });

  document.querySelectorAll("[data-open-rep-view]").forEach((element) => {
    element.addEventListener("click", () => {
      activeView = "rep-view";
      activeVoiceCallId = null;
      selectedCallId = null;
      selectedRep = null;
      render();
    });
  });

  document.querySelectorAll("[data-set-review-status]").forEach((element) => {
    element.addEventListener("click", () => {
      const call = getCallById(element.dataset.callId);
      if (call) {
        call.reviewStatus = element.dataset.setReviewStatus;
        call.managerNote = getDefaultManagerNote(call);
      }
      render();
    });
  });
}

function cardHeader(title) {
  return `
    <div class="card-header">
      <h2>${title}</h2>
      <button class="icon-button" title="Expand chart" aria-label="Expand chart">${expandIcon()}</button>
    </div>
  `;
}

function scorePill(score) {
  const tone = score >= 4 ? "good" : score === 3 ? "neutral" : "risk";
  return `<span class="score-pill ${tone}">${score}/5</span>`;
}

function metricBox(label, value) {
  return `<div class="metric-box"><span>${label}</span><strong>${value}</strong></div>`;
}

function reviewMetric(label, value, tone) {
  return `<div class="review-metric ${tone}"><span>${label}</span><strong>${value}</strong></div>`;
}

function reviewStatusPill(status) {
  return `<span class="review-pill ${getReviewTone(status)}">${status}</span>`;
}

function getReviewTone(status) {
  return {
    "Needs Review": "risk",
    Reviewed: "info",
    Coached: "good",
    Dismissed: "neutral",
  }[status] || "neutral";
}

function getDefaultManagerNote(call) {
  if (call.reviewStatus === "Coached") {
    return `Coaching added: ${call.coaching[0]}`;
  }
  if (call.reviewStatus === "Reviewed") {
    return `Reviewed ${call.account}; evidence and scorecard accepted.`;
  }
  if (call.reviewStatus === "Dismissed") {
    return `Dismissed ${call.account}; no manager coaching needed.`;
  }
  return "";
}

function iconButton(label, icon, variant = "") {
  return `<button class="icon-button ${variant}" title="${label}" aria-label="${label}">${icon}</button>`;
}

function svg(path, viewBox = "0 0 24 24") {
  return `<svg aria-hidden="true" viewBox="${viewBox}" focusable="false">${path}</svg>`;
}

function starIcon() {
  return svg('<path d="M12 3.6l2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.6-5 2.6.9-5.5-4-3.9 5.6-.8L12 3.6z"/>');
}

function searchIcon() {
  return svg('<path d="M10.5 4a6.5 6.5 0 0 1 5.1 10.5l4 4-1.4 1.4-4-4A6.5 6.5 0 1 1 10.5 4zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z"/>');
}

function chevronDownIcon() {
  return svg('<path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6 1.4-1.4z"/>');
}

function plusIcon() {
  return svg('<path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5z"/>');
}

function botIcon() {
  return svg('<path d="M8 4h8v2h2a3 3 0 0 1 3 3v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V9a3 3 0 0 1 3-3h2V4zm1.5 7.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm5 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM8 16h8v-1.8H8V16zM6 8a1 1 0 0 0-1 1v5a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V9a1 1 0 0 0-1-1H6z"/>');
}

function trailheadIcon() {
  return svg('<path d="M12 3 3 19h18L12 3zm0 4.2 5.6 9.8H6.4L12 7.2zm0 4.1 2.4 4.2H9.6l2.4-4.2z"/>');
}

function bellIcon() {
  return svg('<path d="M12 22a2.8 2.8 0 0 0 2.7-2h-5.4A2.8 2.8 0 0 0 12 22zm7-6-2-2.3V10a5 5 0 0 0-4-4.9V3h-2v2.1A5 5 0 0 0 7 10v3.7L5 16v2h14v-2z"/>');
}

function listIcon() {
  return svg('<path d="M5 5h14v3H5V5zm0 5h14v3H5v-3zm0 5h14v3H5v-3zM2 5h2v3H2V5zm0 5h2v3H2v-3zm0 5h2v3H2v-3z"/>');
}

function sparkleIcon() {
  return svg('<path d="M12 2l1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5L12 2zm6.5 11 1 3.2 3.2 1-3.2 1-1 3.2-1-3.2-3.2-1 3.2-1 1-3.2zM5 14l.8 2.7 2.7.8-2.7.8L5 21l-.8-2.7-2.7-.8 2.7-.8L5 14z"/>');
}

function playIcon() {
  return svg('<path d="M8 5v14l11-7L8 5z"/>');
}

function volumeIcon() {
  return svg('<path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/>');
}

function commentIcon() {
  return svg('<path d="M4 4h16v12H8l-4 4V4zm2 2v9.2L7.2 14H18V6H6z"/>');
}

function linkIcon() {
  return svg('<path d="M10.6 13.4a1 1 0 0 1 0-1.4l4.6-4.6a3 3 0 0 1 4.2 4.2l-2 2-1.4-1.4 2-2a1 1 0 0 0-1.4-1.4L12 13.4a1 1 0 0 1-1.4 0zM7.4 16.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 1 1 1.4 1.4l-4.6 4.6A3 3 0 1 1 6 13.8l2-2 1.4 1.4-2 2a1 1 0 0 0 0 1.4z"/>');
}

function questionIcon() {
  return svg('<path d="M11 17h2v2h-2v-2zm1-14a5 5 0 0 0-5 5h2a3 3 0 1 1 4.6 2.5c-1.2.8-1.8 1.7-1.8 3.5h2c0-1.1.3-1.5 1-2 1.3-.9 2.2-2.1 2.2-4a5 5 0 0 0-5-5z"/>');
}

function gearIcon() {
  return svg('<path d="M19.4 13.5c.1-.5.1-1 .1-1.5s0-1-.1-1.5l2-1.5-2-3.5-2.4 1a8 8 0 0 0-2.6-1.5L14 2h-4l-.4 3A8 8 0 0 0 7 6.5l-2.4-1-2 3.5 2 1.5A8.9 8.9 0 0 0 4.5 12c0 .5 0 1 .1 1.5l-2 1.5 2 3.5 2.4-1a8 8 0 0 0 2.6 1.5l.4 3h4l.4-3a8 8 0 0 0 2.6-1.5l2.4 1 2-3.5-2-1.5zM12 15.5A3.5 3.5 0 1 1 12 8a3.5 3.5 0 0 1 0 7.5z"/>');
}

function shareIcon() {
  return svg('<path d="M18 16.1c-.8 0-1.5.3-2 .9L8.9 12.9c.1-.3.1-.5.1-.9s0-.6-.1-.9L16 7c.5.5 1.2.9 2 .9a3 3 0 1 0-3-3c0 .3 0 .6.1.9L8 9.9a3 3 0 1 0 0 4.2l7.1 4.2c-.1.2-.1.5-.1.8a3 3 0 1 0 3-3z"/>');
}

function refreshIcon() {
  return svg('<path d="M17.7 6.3A8 8 0 1 0 20 12h-2a6 6 0 1 1-1.8-4.3L13 11h8V3l-3.3 3.3z"/>');
}

function moreIcon() {
  return svg('<path d="M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>');
}

function expandIcon() {
  return svg('<path d="M5 5h6v2H8.4l3.1 3.1-1.4 1.4L7 8.4V11H5V5zm8 0h6v6h-2V8.4l-3.1 3.1-1.4-1.4L15.6 7H13V5zM5 13h2v2.6l3.1-3.1 1.4 1.4L8.4 17H11v2H5v-6zm12 0h2v6h-6v-2h2.6l-3.1-3.1 1.4-1.4 3.1 3.1V13z"/>');
}

function closeIcon() {
  return svg('<path d="M18.3 5.7L12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3 1.4 1.4z"/>');
}

function dashboardIcon() {
  return svg('<path d="M4 13h6v7H4v-7zm10-9h6v16h-6V4zM4 4h6v7H4V4z"/>');
}

function phoneIcon() {
  return svg('<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.4.6 3.7.6.5 0 .8.3.8.8V20c0 .5-.3.8-.8.8A17 17 0 0 1 3.2 3.8c0-.5.3-.8.8-.8h3.7c.5 0 .8.3.8.8 0 1.3.2 2.5.6 3.7.1.4 0 .8-.3 1.1l-2.2 2.2z"/>');
}

function macroIcon() {
  return svg('<path d="M4 5h16v3H4V5zm0 5h10v3H4v-3zm0 5h16v3H4v-3z"/>');
}

render();
