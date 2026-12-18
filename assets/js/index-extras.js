/* Skill chips — sourced from the Dec 2026 resume PDF, rendered on index + resume pages */
(function () {
  "use strict";
  var AI = ["Prompt engineering", "Adversarial red-teaming", "Jailbreak design", "Prompt-injection testing", "Multi-turn manipulation", "Rubric-based evaluation", "Side-by-side ranking", "Annotation QA", "Model behaviour monitoring", "Generative AI guardrails", "RLHF data quality", "Data annotation"];
  var CONTENT = ["Content strategy", "Content writing", "SEO · GEO · AEO", "Copywriting", "Technical writing", "UI/UX writing", "Video scripting", "Proofreading", "Root cause analysis", "Knowledge base management", "Project management", "Google Ads"];
  var AI_TOOLING = ["n8n agentic workflows", "AEO & GEO site audits", "Pillar-level grading", "Severity-ranked fixes", "Prioritised editorial roadmaps", "AI optimisation", "REST APIs · JSON · XML", "Zero missed sign-offs"];
  var TOOLS = ["ChatGPT", "Claude", "OpenWeb UI", "Ollama", "Cloud", "Gemini", "n8n", "Jasper AI", "Canva", "Grammarly", "SEMRush", "Wrike", "CMS (Brain)", "SharePoint", "WordPress", "Wix", "JSON · XML · REST APIs"];

  var PLANS = {
    svc1: { list: AI, variant: "chip" },
    svc2: { list: CONTENT, variant: "chip" },
    svc3: { list: AI_TOOLING, variant: "chip" },
    sk1: { list: AI, variant: "chip chip-accent" },
    sk2: { list: CONTENT, variant: "chip chip-accent" },
    sk3: { list: TOOLS, variant: "chip chip-accent" },
    rsk1: { list: AI, variant: "chip chip-accent" },
    rsk2: { list: CONTENT, variant: "chip chip-accent" },
    rsk3: { list: TOOLS, variant: "chip chip-accent" }
  };

  function fill(id, plan) {
    var host = document.getElementById(id);
    if (!host || host.children.length) return;
    plan.list.forEach(function (label) {
      var chip = document.createElement("span");
      chip.className = plan.variant;
      chip.textContent = label;
      var li = document.createElement("li");
      li.appendChild(chip);
      host.appendChild(li);
    });
  }

  function run() {
    Object.keys(PLANS).forEach(function (id) { fill(id, PLANS[id]); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();