/* =========================================================
   VIOLENTOMETRO INTERACTIVO — violentometro.js
   ========================================================= */

const violentometroData = [
  {
    level: 1,
    title: "Playful / Joking",
    emoji: "😊",
    color: "#fbbf24",
    borderClass: "border-1",
    severity: "Low risk",
    description: "Comments, jokes, or behaviors that may seem harmless but can be the first sign of disrespect. They might make you feel uncomfortable even if others think it's 'just a joke.'",
    examples: [
      "Jokes that mock your appearance or abilities",
      "Comments like 'You can't do it' or 'That's for men/women'",
      "Teasing that makes you feel uncomfortable",
      "Ignoring your opinion in group decisions",
      "Making fun of your interests or hobbies"
    ],
    advice: "Talk to the person and express how their behavior makes you feel. If it continues, it's time to set clear boundaries.",
    showEmergency: false
  },
  {
    level: 2,
    title: "Control",
    emoji: "🔒",
    color: "#f59e0b",
    borderClass: "border-2",
    severity: "Low to moderate risk",
    description: "One person begins to control aspects of the other's life. This includes monitoring who they talk to, where they go, and what they do.",
    examples: [
      "Checking your phone or social media without permission",
      "Asking where you are at all times",
      "Deciding who you can or cannot talk to",
      "Controlling how you dress or look",
      "Getting upset when you spend time with friends or family"
    ],
    advice: "Control is not love. Establish clear limits and communicate that you need your personal space and freedom.",
    showEmergency: false
  },
  {
    level: 3,
    title: "Isolation",
    emoji: "🚪",
    color: "#f97316",
    borderClass: "border-3",
    severity: "Moderate risk",
    description: "The person tries to separate you from your support network—friends, family, and people who care about you. This makes you more vulnerable.",
    examples: [
      "Making you feel guilty for spending time with family",
      "Criticizing your friends so you stop seeing them",
      "Creating conflicts between you and your loved ones",
      "Making you feel like no one else understands you",
      "Preventing you from attending social events"
    ],
    advice: "Maintain your support network. Isolation is a dangerous sign. Talk to someone you trust about what's happening.",
    showEmergency: false
  },
  {
    level: 4,
    title: "Humiliation",
    emoji: "😢",
    color: "#ea580c",
    borderClass: "border-4",
    severity: "Moderate to high risk",
    description: "Behavior that makes you feel ashamed, worthless, or embarrassed, especially in front of others. It destroys your self-esteem.",
    examples: [
      "Making fun of you in public",
      "Criticizing you constantly",
      "Comparing you unfavorably with others",
      "Sharing embarrassing things about you",
      "Making you feel like you're never good enough"
    ],
    advice: "Humiliation is a form of psychological violence. You don't deserve to be treated this way. Seek support from a trusted person or professional.",
    showEmergency: false
  },
  {
    level: 5,
    title: "Threats and Intimidation",
    emoji: "⚠️",
    color: "#dc2626",
    borderClass: "border-5",
    severity: "High risk",
    description: "Words or actions that make you feel afraid. This includes direct or indirect threats, intimidating looks, or destroying objects.",
    examples: [
      "Saying 'You'll regret it' or 'I'll make your life impossible'",
      "Threatening to hurt you, your family, or your pets",
      "Breaking objects or punching walls to scare you",
      "Intimidating looks or gestures",
      "Threatening to share private information or photos"
    ],
    advice: "Threats are a serious warning sign. Document everything and seek help immediately. This is not normal and can escalate.",
    showEmergency: true
  },
  {
    level: 6,
    title: "Physical Violence",
    emoji: "✋",
    color: "#b91c1c",
    borderClass: "border-6",
    severity: "Very high risk",
    description: "Any physical aggression, from pushing and grabbing to hitting. There is no such thing as 'minor' physical violence.",
    examples: [
      "Pushing, shoving, or grabbing you",
      "Hitting, slapping, or punching",
      "Pulling your hair or twisting your arm",
      "Throwing objects at you",
      "Blocking your way or restraining you"
    ],
    advice: "Physical violence is a crime. Call 911 immediately. Seek medical attention if needed and document any injuries.",
    showEmergency: true
  },
  {
    level: 7,
    title: "Sexual Violence",
    emoji: "🚫",
    color: "#991b1b",
    borderClass: "border-7",
    severity: "Extreme risk",
    description: "Any sexual act without your consent, including harassment, unwanted touching, and coercion. Consent must be free and voluntary.",
    examples: [
      "Unwanted touching or kissing",
      "Pressuring you for sexual acts",
      "Forcing you to watch or participate in sexual content",
      "Making sexual comments about you",
      "Sharing intimate images without consent"
    ],
    advice: "Sexual violence is a serious crime. Call 911 immediately. You have the right to report and receive support. No one has the right to violate your body.",
    showEmergency: true
  },
  {
    level: 8,
    title: "Femicide / Extreme Danger",
    emoji: "💀",
    color: "#7f1d1d",
    borderClass: "border-8",
    severity: "Life-threatening",
    description: "The most extreme level of violence. There are clear signs that your life may be in immediate danger. This requires urgent intervention.",
    examples: [
      "Choking or strangulation",
      "Threats to kill you or your loved ones",
      "Access to weapons and threats to use them",
      "Extreme jealousy with accusations of infidelity",
      "Forcing you to stay against your will"
    ],
    advice: "YOUR LIFE IS IN DANGER. Call 911 immediately. Seek a safe place. Contact a women's shelter or support center. Do not stay alone.",
    showEmergency: true
  }
];

let currentViolentometroLevel = 0;

function initViolentometro() {
  const container = document.getElementById('violentometroApp');
  if (!container) return;

  container.innerHTML = `
    <div class="violentometro-container">
      <div class="violentometro-meter" id="violentometroMeter">
        ${violentometroData.map((item, index) => `
          <div class="meter-segment segment-${item.level}" 
               data-level="${index}"
               title="${item.title}"
               onclick="selectViolentometroLevel(${index})">
            ${item.level}
          </div>
        `).join('')}
      </div>

      <div class="violentometro-legend">
        <div class="legend-item">
          <span class="legend-dot" style="background:#fbbf24;"></span> Low
        </div>
        <div class="legend-item">
          <span class="legend-dot" style="background:#f97316;"></span> Moderate
        </div>
        <div class="legend-item">
          <span class="legend-dot" style="background:#dc2626;"></span> High
        </div>
        <div class="legend-item">
          <span class="legend-dot" style="background:#7f1d1d;"></span> Extreme
        </div>
      </div>

      <div class="violentometro-card" id="violentometroCard">
        <div class="violentometro-card-header">
          <div class="violentometro-card-icon" id="vmIcon">👋</div>
          <div>
            <h3 class="violentometro-card-title" id="vmTitle">Select a level</h3>
            <span class="violentometro-card-level" id="vmSeverity">—</span>
          </div>
        </div>
        <p class="violentometro-card-desc" id="vmDesc">
          Click on any number in the meter above to learn about different levels of violence. 
          The Violentometer helps you identify warning signs in a relationship.
        </p>
        <div class="violentometro-examples" id="vmExamples" style="display:none;">
          <h5>Examples of this level</h5>
          <ul id="vmExamplesList"></ul>
        </div>
        <div class="violentometro-actions" id="vmActions" style="display:none;">
          <button class="btn primary" onclick="goToReportFromViolentometro()">
            📝 Report this situation
          </button>
          <button class="btn outline" onclick="scrollToOrientacion()">
            🆘 Get help now
          </button>
        </div>
        <div class="violentometro-emergency" id="vmEmergency">
          <p>⚠️ This level represents a serious danger. If you are experiencing this, call <strong>911</strong> immediately.</p>
          <button class="sos-confirm-btn" onclick="openSosFromViolentometro()">
            🚨 Activate SOS Alert
          </button>
        </div>
      </div>

      <div class="violentometro-nav">
        <button class="violentometro-nav-btn" id="vmPrevBtn" onclick="navigateViolentometro(-1)" disabled>
          ← Previous
        </button>
        <span class="violentometro-counter" id="vmCounter">— / 8</span>
        <button class="violentometro-nav-btn" id="vmNextBtn" onclick="navigateViolentometro(1)">
          Next →
        </button>
      </div>

      <div class="violentometro-footer-legend">
        <div class="violentometro-footer-legend-item">
          <span class="dot" style="background:#fbbf24;"></span> Zone of warning
        </div>
        <div class="violentometro-footer-legend-item">
          <span class="dot" style="background:#f59e0b;"></span> Zone of alarm
        </div>
        <div class="violentometro-footer-legend-item">
          <span class="dot" style="background:#dc2626;"></span> Zone of danger
        </div>
        <div class="violentometro-footer-legend-item">
          <span class="dot" style="background:#7f1d1d;"></span> Zone of extreme danger
        </div>
      </div>
    </div>
  `;

  // Initialize with no selection
  updateViolentometroDisplay(-1);
}

function selectViolentometroLevel(index) {
  currentViolentometroLevel = index;
  updateViolentometroDisplay(index);
  
  // Update segments
  document.querySelectorAll('.meter-segment').forEach((seg, i) => {
    seg.classList.toggle('active', i === index);
  });
}

function updateViolentometroDisplay(index) {
  const card = document.getElementById('violentometroCard');
  const icon = document.getElementById('vmIcon');
  const title = document.getElementById('vmTitle');
  const severity = document.getElementById('vmSeverity');
  const desc = document.getElementById('vmDesc');
  const examplesBox = document.getElementById('vmExamples');
  const examplesList = document.getElementById('vmExamplesList');
  const actions = document.getElementById('vmActions');
  const emergency = document.getElementById('vmEmergency');
  const counter = document.getElementById('vmCounter');
  const prevBtn = document.getElementById('vmPrevBtn');
  const nextBtn = document.getElementById('vmNextBtn');

  if (index < 0 || index >= violentometroData.length) {
    // No selection
    card.className = 'violentometro-card';
    icon.textContent = '👋';
    title.textContent = 'Select a level';
    severity.textContent = '—';
    desc.textContent = 'Click on any number in the meter above to learn about different levels of violence. The Violentometer helps you identify warning signs in a relationship.';
    examplesBox.style.display = 'none';
    actions.style.display = 'none';
    emergency.classList.remove('show');
    counter.textContent = '— / 8';
    prevBtn.disabled = true;
    nextBtn.disabled = false;
    return;
  }

  const data = violentometroData[index];
  
  card.className = `violentometro-card ${data.borderClass}`;
  icon.textContent = data.emoji;
  title.textContent = data.title;
  severity.textContent = data.severity;
  desc.textContent = data.description;
  
  examplesList.innerHTML = data.examples.map(ex => `<li>${ex}</li>`).join('');
  examplesBox.style.display = 'block';
  actions.style.display = 'flex';
  
  if (data.showEmergency) {
    emergency.classList.add('show');
  } else {
    emergency.classList.remove('show');
  }
  
  counter.textContent = `${data.level} / 8`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === violentometroData.length - 1;
  
  // Add advice as a highlighted note
  if (!document.getElementById('vmAdvice')) {
    const adviceEl = document.createElement('div');
    adviceEl.id = 'vmAdvice';
    adviceEl.style.cssText = 'margin-top: 16px; padding: 14px 18px; background: #eff6ff; border-left: 4px solid var(--accent); border-radius: 6px; font-size: 0.92rem; color: var(--primary);';
    actions.parentNode.insertBefore(adviceEl, actions);
  }
  document.getElementById('vmAdvice').textContent = `💡 ${data.advice}`;
}

function navigateViolentometro(direction) {
  const newLevel = currentViolentometroLevel + direction;
  if (newLevel >= 0 && newLevel < violentometroData.length) {
    selectViolentometroLevel(newLevel);
  }
}

function goToReportFromViolentometro() {
  const reportSection = document.getElementById('reportar');
  if (reportSection) {
    reportSection.scrollIntoView({ behavior: 'smooth' });
    // Pre-fill the risk level based on current violentometro level
    const data = violentometroData[currentViolentometroLevel];
    const riskSelect = document.getElementById('nivelRiesgo');
    if (riskSelect && data) {
      if (data.level >= 6) riskSelect.value = 'Alto';
      else if (data.level >= 3) riskSelect.value = 'Medio';
      else riskSelect.value = 'Bajo';
    }
  }
}

function scrollToOrientacion() {
  const orientacionSection = document.getElementById('orientacion');
  if (orientacionSection) {
    orientacionSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function openSosFromViolentometro() {
  const sosModal = document.getElementById('sosModal');
  if (sosModal) {
    sosModal.classList.remove('hidden');
  }
}

// Make functions globally available
window.selectViolentometroLevel = selectViolentometroLevel;
window.navigateViolentometro = navigateViolentometro;
window.goToReportFromViolentometro = goToReportFromViolentometro;
window.scrollToOrientacion = scrollToOrientacion;
window.openSosFromViolentometro = openSosFromViolentometro;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initViolentometro);