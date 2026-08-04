(function () {
  "use strict";
  const data = window.UNIVERSITY_LAB_DEMO_DATA;
  if (!data) return;

  const select = document.getElementById("target-select");
  const form = document.getElementById("target-form");
  const systemToggle = document.getElementById("system-toggle");
  const comparison = document.getElementById("comparison");
  const svg = document.getElementById("hero-viz");
  const readout = document.getElementById("readout");
  let currentSystem = data.defaultSystem;

  Object.entries(data.targets).forEach(([key, target]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = target.label;
    select.appendChild(option);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "evidence-option";
    button.dataset.target = key;
    button.innerHTML = `<span>${target.shortLabel}</span><span>${target.evidence}</span><strong>${target.anchor}</strong>`;
    button.addEventListener("click", () => render(key));
    comparison.appendChild(button);
  });

  function svgElement(tag, attributes) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  }

  function addWrappedText(text, x, y, width, className) {
    const node = svgElement("text", { x, y, class: className, "text-anchor": "middle" });
    const words = text.split(" ");
    let line = "";
    let lineNumber = 0;
    words.forEach((word) => {
      const test = `${line} ${word}`.trim();
      if (test.length > width && line) {
        const span = svgElement("tspan", { x, dy: lineNumber === 0 ? 0 : 16 });
        span.textContent = line;
        node.appendChild(span);
        line = word;
        lineNumber += 1;
      } else {
        line = test;
      }
    });
    const span = svgElement("tspan", { x, dy: lineNumber === 0 ? 0 : 16 });
    span.textContent = line;
    node.appendChild(span);
    svg.appendChild(node);
  }

  function drawPath(target, plan) {
    svg.replaceChildren();
    const stages = [
      ["Perturb", plan.perturbation],
      ["Observe", plan.primary],
      ["Validate", plan.orthogonal],
      ["Decide", plan.decision]
    ];
    stages.forEach(([label, detail], index) => {
      const x = 15 + index * 148;
      if (index < stages.length - 1) {
        svg.appendChild(svgElement("line", { x1: x + 132, y1: 116, x2: x + 150, y2: 116, class: "path-arrow" }));
        svg.appendChild(svgElement("polygon", { points: `${x + 150},116 ${x + 143},111 ${x + 143},121`, class: "path-arrow-head" }));
      }
      svg.appendChild(svgElement("rect", { x, y: 48, width: 132, height: 137, rx: 3, class: index === 3 ? "path-box path-box-final" : "path-box" }));
      addWrappedText(label, x + 66, 73, 14, "path-label");
      addWrappedText(detail, x + 66, 99, 19, "path-detail");
    });
    const source = svgElement("text", { x: 300, y: 230, class: "path-source", "text-anchor": "middle" });
    source.textContent = `${target.anchor} source anchor · ${currentSystem === "mouse" ? "mouse explant" : "human iPSC proposal"}`;
    svg.appendChild(source);
  }

  function render(key) {
    const target = data.targets[key];
    if (!target) return;
    const plan = target.plans[currentSystem];
    select.value = key;
    drawPath(target, plan);
    document.getElementById("primary-readout").textContent = plan.primary;
    document.getElementById("orthogonal-readout").textContent = plan.orthogonal;
    document.getElementById("required-controls").textContent = plan.controls;
    document.getElementById("decision-rule").textContent = plan.decision;
    document.getElementById("metric-one").textContent = target.anchor;
    document.getElementById("metric-one-label").textContent = target.anchorLabel;
    readout.innerHTML = `<p><strong>What this lets the lab do:</strong> compare a mechanism-specific pilot with a pre-specified control stack and decision rule before committing a larger experiment.</p><p><strong>Where Cathy adds value:</strong> ${plan.contribution}</p>`;
    comparison.querySelectorAll("button").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.target === key);
    });
  }

  systemToggle.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-system]");
    if (!button) return;
    currentSystem = button.dataset.system;
    systemToggle.querySelectorAll("button").forEach((candidate) => {
      candidate.setAttribute("aria-pressed", String(candidate === button));
    });
    render(select.value);
  });

  form.addEventListener("change", () => render(select.value));
  render(data.defaultTarget);
}());
