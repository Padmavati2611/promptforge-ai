// ============================================================
// DATA
// ============================================================
const promptTemplates = {
  coding: [
    { title: 'Code Review', prompt: 'Review the following code for bugs, performance issues, and best practices:' },
    { title: 'Generate Function', prompt: 'Write a clean, well-documented function that:' },
    { title: 'Debug Assistant', prompt: "I'm getting this error. Help me debug and fix it:" },
    { title: 'Architecture Design', prompt: 'Design a scalable architecture for:' },
  ],
  resume: [
    { title: 'Optimize Resume', prompt: 'Optimize this resume bullet point for ATS systems:' },
    { title: 'Cover Letter', prompt: 'Write a professional cover letter for:' },
    { title: 'LinkedIn Bio', prompt: 'Write a compelling LinkedIn about section for:' },
  ],
  marketing: [
    { title: 'Social Media', prompt: 'Create a viral social media post about:' },
    { title: 'Email Campaign', prompt: 'Write a high-converting email sequence for:' },
    { title: 'Ad Copy', prompt: 'Generate compelling ad copy for:' },
    { title: 'SEO Content', prompt: 'Write SEO-optimized content about:' },
  ],
  healthcare: [
    { title: 'Patient Summary', prompt: 'Summarize the following patient case:' },
    { title: 'Medical Research', prompt: 'Explain this medical research finding in simple terms:' },
    { title: 'Symptom Checker', prompt: 'Analyze these symptoms and suggest possible conditions:' },
  ],
  education: [
    { title: 'Lesson Plan', prompt: 'Create a detailed lesson plan for:' },
    { title: 'Study Guide', prompt: 'Generate a comprehensive study guide for:' },
    { title: 'Quiz Generator', prompt: 'Create a quiz with 10 questions about:' },
    { title: 'Explain Concept', prompt: 'Explain this concept to a beginner:' },
  ],
  content: [
    { title: 'Blog Post', prompt: 'Write a comprehensive blog post about:' },
    { title: 'Video Script', prompt: 'Write an engaging video script for:' },
    { title: 'Newsletter', prompt: 'Write a weekly newsletter about:' },
    { title: 'Story Idea', prompt: 'Generate creative story ideas about:' },
  ],
};

const categoryColors = {
  coding: 'from-blue-500 to-cyan-500',
  resume: 'from-emerald-500 to-teal-500',
  marketing: 'from-orange-500 to-amber-500',
  healthcare: 'from-red-500 to-pink-500',
  education: 'from-purple-500 to-violet-500',
  content: 'from-pink-500 to-rose-500',
};

const categoryIcons = {
  coding: 'fa-code',
  resume: 'fa-file-lines',
  marketing: 'fa-bullhorn',
  healthcare: 'fa-heart',
  education: 'fa-graduation-cap',
  content: 'fa-pen',
};

const categoryLabels = {
  coding: 'Coding',
  resume: 'Resume Writing',
  marketing: 'Marketing',
  healthcare: 'Healthcare',
  education: 'Education',
  content: 'Content Creation',
};

const llmModels = [
  { id: 'gpt4', name: 'GPT-4', provider: 'OpenAI', icon: '🤖', color: '#10a37f' },
  { id: 'gemini', name: 'Gemini Pro', provider: 'Google', icon: '🧠', color: '#4285f4' },
  { id: 'claude', name: 'Claude 3', provider: 'Anthropic', icon: '🌿', color: '#d97706' },
  { id: 'llama', name: 'Llama 3', provider: 'Meta', icon: '🦙', color: '#8b5cf6' },
];

const analyticsData = {
  totalPrompts: 12847,
  bestModel: 'GPT-4',
  averageAccuracy: 92.4,
  successRate: 94.7,
  tokenUsage: 14589230,
  avgResponseTime: 1.8,
  dailyPrompts: [
    { date: 'Mon', prompts: 320 },
    { date: 'Tue', prompts: 450 },
    { date: 'Wed', prompts: 380 },
    { date: 'Thu', prompts: 520 },
    { date: 'Fri', prompts: 490 },
    { date: 'Sat', prompts: 280 },
    { date: 'Sun', prompts: 350 },
  ],
  modelPerformance: [
    { name: 'GPT-4', accuracy: 95, speed: 85, usage: 40 },
    { name: 'Gemini', accuracy: 90, speed: 92, usage: 25 },
    { name: 'Claude', accuracy: 93, speed: 80, usage: 20 },
    { name: 'Llama', accuracy: 86, speed: 88, usage: 15 },
  ],
  responseTimes: [
    { time: '00:00', gpt4: 1.2, gemini: 0.8, claude: 1.5, llama: 1.0 },
    { time: '04:00', gpt4: 1.0, gemini: 0.7, claude: 1.3, llama: 0.9 },
    { time: '08:00', gpt4: 1.8, gemini: 1.2, claude: 2.0, llama: 1.4 },
    { time: '12:00', gpt4: 2.1, gemini: 1.5, claude: 2.3, llama: 1.6 },
    { time: '16:00', gpt4: 2.0, gemini: 1.4, claude: 2.1, llama: 1.5 },
    { time: '20:00', gpt4: 1.5, gemini: 1.0, claude: 1.7, llama: 1.2 },
  ],
};

// ============================================================
// ANIMATED BACKGROUND
// ============================================================
(function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 3 + 1,
      alpha: Math.random() * 0.5 + 0.1,
    });
  }
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
      ctx.fill();
      particles.slice(i + 1).forEach(p2 => {
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(animate);
  }
  animate();
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
})();

// ============================================================
// TYPEWRITER EFFECT
// ============================================================
(function typewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const text = 'Optimize prompts, compare LLM responses, and find the perfect AI model for every task.';
  let idx = 0;
  function type() {
    if (idx < text.length) {
      el.textContent += text[idx];
      idx++;
      setTimeout(type, 25);
    }
  }
  setTimeout(type, 500);
})();

// ============================================================
// NAVIGATION
// ============================================================
function showDashboard() {
  document.getElementById('landingPage').style.display = 'none';
  document.getElementById('dashboardPage').style.display = 'block';
  document.body.style.overflow = 'hidden';
  renderDashboardContent();
}

function showLanding() {
  document.getElementById('landingPage').style.display = 'block';
  document.getElementById('dashboardPage').style.display = 'none';
  document.body.style.overflow = 'auto';
}

function toggleMobileNav() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// ============================================================
// SIDEBAR
// ============================================================
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
}

function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.querySelector('.sidebar-overlay').classList.add('show');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.querySelector('.sidebar-overlay').classList.remove('show');
}

// ============================================================
// PAGE SWITCHING
// ============================================================
function switchPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector(`.nav-item[data-page="${page}"]`)?.classList.add('active');

  closeMobileSidebar();

  if (page === 'analytics') renderAnalyticsCharts();
  if (page === 'compare') {
    renderTemplateButtons(document.querySelector('.templates-compare'), (text) => {
      document.getElementById('compareInput').value = text;
      updateCompareCount(document.getElementById('compareInput'));
    });
  }
  if (page === 'optimizer') {
    renderTemplateButtons(document.querySelector('.templates-opt'), (text) => {
      document.getElementById('optInput').value = text;
      updateOptCharCount(document.getElementById('optInput'));
    });
  }
}

// ============================================================
// NOTIFICATIONS
// ============================================================
function toggleNotifs() {
  const dd = document.getElementById('notifDropdown');
  dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.notif-wrap')) {
    document.getElementById('notifDropdown').style.display = 'none';
  }
});

// ============================================================
// THEME TOGGLE
// ============================================================
function toggleTheme() {
  const icon = document.getElementById('themeIcon');
  icon.classList.toggle('fa-sun');
  icon.classList.toggle('fa-moon');
}

// ============================================================
// EXPORT
// ============================================================
function toggleExport(btn) {
  const dd = btn.parentElement.querySelector('.export-dropdown');
  if (dd) dd.classList.toggle('show');
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.export-wrap')) {
    document.querySelectorAll('.export-dropdown.show').forEach(d => d.classList.remove('show'));
  }
});

function exportJSON(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'promptforge-report.json';
  a.click();
  URL.revokeObjectURL(url);
}

function exportTXT(text) {
  const blob = new Blob([typeof text === 'string' ? text : JSON.stringify(text, null, 2)], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'promptforge-report.txt';
  a.click();
  URL.revokeObjectURL(url);
}

function exportCSV(obj) {
  const data = typeof obj === 'object' ? obj : {};
  const headers = Object.keys(data);
  const values = Object.values(data);
  const csv = [headers.join(','), values.join(',')].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'promptforge-report.csv';
  a.click();
  URL.revokeObjectURL(url);
}

// ============================================================
// VOICE INPUT
// ============================================================
function toggleVoice(btn) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert('Voice input is not supported in your browser.');
    return;
  }
  if (btn.classList.contains('listening')) {
    btn.classList.remove('listening');
    const pulse = btn.querySelector('.voice-pulse');
    if (pulse) pulse.remove();
    if (window.__recognition) {
      window.__recognition.stop();
      window.__recognition = null;
    }
    if (window.__voiceInterval) {
      clearInterval(window.__voiceInterval);
      window.__voiceInterval = null;
    }
    return;
  }
  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  window.__recognition = recognition;
  btn.classList.add('listening');
  const pulse = document.createElement('div');
  pulse.className = 'voice-pulse';
  btn.appendChild(pulse);

  recognition.onresult = (event) => {
    const transcript = Array.from(event.results).map(r => r[0].transcript).join('');
    const textarea = btn.closest('.glass-card')?.querySelector('textarea');
    if (textarea) textarea.value = transcript;
    if (event.results[event.results.length - 1].isFinal) {
      btn.classList.remove('listening');
      const p = btn.querySelector('.voice-pulse');
      if (p) p.remove();
      recognition.stop();
      window.__recognition = null;
      if (window.__voiceInterval) { clearInterval(window.__voiceInterval); window.__voiceInterval = null; }
    }
  };
  recognition.onerror = () => {
    btn.classList.remove('listening');
    const p = btn.querySelector('.voice-pulse');
    if (p) p.remove();
    window.__recognition = null;
    if (window.__voiceInterval) { clearInterval(window.__voiceInterval); window.__voiceInterval = null; }
  };
  recognition.start();
  window.__voiceInterval = setInterval(() => {}, 200);
}

// ============================================================
// CHAR COUNTS
// ============================================================
function updateCharCount(ta) {
  ta.parentElement.querySelector('.char-count').textContent = ta.value.length + ' characters';
}

function updateOptCharCount(ta) {
  ta.parentElement.querySelector('.char-count').textContent = ta.value.length + ' chars';
}

function updateCompareCount(ta) {
  ta.parentElement.querySelector('.char-count').textContent = ta.value.length + ' characters';
}

// ============================================================
// PROMPT OPTIMIZER
// ============================================================
function optimizePromptFn(text) {
  const prefixes = [
    "Please provide a comprehensive and detailed response to the following. Ensure your answer is well-structured, accurate, and insightful.",
    "Act as an expert in this domain. Provide a thorough analysis with specific examples and actionable insights.",
    "Generate a high-quality, professional response. Focus on clarity, depth, and practical applicability.",
    "As an industry-leading specialist, provide an in-depth response that demonstrates expertise and nuanced understanding.",
  ];
  const suffix = "\n\nContext & Requirements:\n- Be specific and detailed\n- Use examples where relevant\n- Structure the response clearly\n- Cite sources when possible\n- Consider edge cases";
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  return `${prefix}\n\n${text}${suffix}`;
}

function optimizePrompt() {
  const input = document.getElementById('optInput');
  const resultDiv = document.getElementById('optResult');
  const btnText = document.getElementById('optBtnText');
  if (!input.value.trim()) return;

  btnText.innerHTML = '<div class="spinner"></div> Optimizing...';
  const btn = btnText.closest('button');
  btn.disabled = true;

  setTimeout(() => {
    const optimized = optimizePromptFn(input.value);
    document.getElementById('optOriginalText').textContent = input.value;
    const optEl = document.getElementById('optOptimizedText');
    optEl.textContent = '';
    resultDiv.style.display = 'block';
    resultDiv.style.animation = 'none';
    resultDiv.offsetHeight;
    resultDiv.style.animation = 'fadeUp 0.6s ease forwards';

    let idx = 0;
    function typeOpt() {
      if (idx < optimized.length) {
        optEl.textContent += optimized[idx];
        idx++;
        setTimeout(typeOpt, 10);
      }
    }
    typeOpt();

    btnText.textContent = 'Optimize Prompt';
    btn.disabled = false;
  }, 1500);
}

function resetOptimizer() {
  document.getElementById('optInput').value = '';
  document.getElementById('optResult').style.display = 'none';
}

function copyOptimized() {
  const text = document.getElementById('optOptimizedText').textContent;
  navigator.clipboard.writeText(text);
  const icon = document.getElementById('optCopyIcon');
  icon.className = 'fas fa-check';
  icon.style.color = '#22c55e';
  setTimeout(() => {
    icon.className = 'fas fa-copy';
    icon.style.color = '';
  }, 2000);
}

// ============================================================
// LLM RESPONSES
// ============================================================
function getLLMResponse(model, prompt) {
  const responses = {
    gpt4: `# Analysis Response\n\n## Key Findings\n\nBased on my analysis of "${prompt.substring(0, 50)}...", I've identified several important considerations:\n\n1. **Context Matters**: The effectiveness depends heavily on the specific use case and target audience.\n\n2. **Best Practices**: Industry standards suggest approaching this with a structured methodology.\n\n3. **Recommendations**: I recommend breaking down the problem into smaller, manageable components.\n\n## Detailed Breakdown\n\n\`\`\`json\n{\n  "approach": "systematic",\n  "confidence": 0.95,\n  "next_steps": ["analyze", "implement", "validate"]\n}\n\`\`\`\n\n> "The most effective solutions come from understanding the core problem deeply."\n\n### Action Items\n- Define clear objectives\n- Gather requirements\n- Prototype solutions\n- Iterate based on feedback`,
    gemini: `## Comprehensive Analysis\n\nI've examined your prompt and here's my detailed response:\n\n### Core Insights\n\nThe request regarding "${prompt.substring(0, 40)}..." requires a multi-faceted approach. Let me break it down:\n\n| Aspect | Priority | Complexity |\n|--------|----------|------------|\n| Research | High | Medium |\n| Planning | High | Low |\n| Execution | Medium | High |\n\n### Methodology\n1. **Discovery Phase** - Understand the requirements thoroughly\n2. **Strategy Development** - Create a comprehensive plan\n3. **Implementation** - Execute with precision\n\n### Key Considerations\n- **Scalability**: Ensure the solution can grow with needs\n- **Maintainability**: Code and processes should be clean\n- **Performance**: Optimize for speed and efficiency`,
    claude: `# Thoughtful Analysis\n\nI appreciate this prompt about "${prompt.substring(0, 45)}...". Let me offer a nuanced perspective.\n\n## Deep Dive\n\nThis is a complex topic that benefits from careful consideration. Here's my structured analysis:\n\n### Principles to Consider\n\n• **First Principles**: Break down to fundamental truths\n• **Systems Thinking**: Consider interconnected elements\n• **User-Centric**: Always prioritize the end-user experience\n\n### Recommended Framework\n\nI suggest using the **IDEAL** framework:\n- **I**dentify the core challenge\n- **D**evelop multiple approaches\n- **E**valuate trade-offs\n- **A**pply the best solution\n- **L**earn and iterate\n\n### Potential Pitfalls\n> Watch out for common mistakes like over-engineering or analysis paralysis.`,
    llama: `## Analysis Results\n\nHere's what I found for your prompt about "${prompt.substring(0, 35)}...":\n\n### Quick Summary\nThe optimal approach involves a combination of strategic planning and tactical execution.\n\n### Key Points\n\n1. **Foundation First**\n   - Establish solid groundwork\n   - Define success metrics\n   - Create feedback loops\n\n2. **Build Iteratively**\n   - Start with MVP\n   - Gather data\n   - Refine approach\n\n3. **Scale Intelligently**\n   - Automate where possible\n   - Monitor performance\n   - Optimize continuously\n\n### Verdict\n\n\`\`\`\nConfidence: 88%\nComplexity: Medium\nTime Estimate: 2-3 weeks\n\`\`\`\n\nThis approach has been validated across multiple similar scenarios.`,
  };
  return responses[model] || responses.gpt4;
}

function getQualityScores() {
  return {
    gpt4: { accuracy: 95, clarity: 92, creativity: 88, relevance: 94, grammar: 98, speed: 85 },
    gemini: { accuracy: 90, clarity: 89, creativity: 85, relevance: 91, grammar: 93, speed: 92 },
    claude: { accuracy: 93, clarity: 95, creativity: 91, relevance: 89, grammar: 96, speed: 80 },
    llama: { accuracy: 86, clarity: 84, creativity: 82, relevance: 87, grammar: 90, speed: 88 },
  };
}

function getHallucinationData() {
  return {
    gpt4: { risk: 'low', trustScore: 96, flags: [], warnings: [] },
    gemini: { risk: 'low', trustScore: 93, flags: ['vague_reference'], warnings: ['source_citation'] },
    claude: { risk: 'very_low', trustScore: 97, flags: [], warnings: [] },
    llama: { risk: 'medium', trustScore: 85, flags: ['unverified_claim', 'inconsistent_fact'], warnings: ['fact_check', 'source_verification'] },
  };
}

// ============================================================
// COMPARE MODELS (Dashboard main)
// ============================================================
function compareModels() {
  const prompt = document.getElementById('mainPrompt').value;
  if (!prompt.trim()) return;
  document.getElementById('mainResults').style.display = 'block';
  document.querySelector('#page-dashboard .optimizer-section').innerHTML = renderOptimizer(prompt);
  renderQualityScores(document.getElementById('scoresGridMain'));
  renderTemplates();
  renderAgentWorkflow(document.querySelector('.agent-workflow'));
  renderSafetyChecks(document.querySelector('.safety-checks'));
  renderLLMResults(prompt);
  window.__currentPrompt = prompt;
}

function renderOptimizer(prompt) {
  const optimized = optimizePromptFn(prompt);
  return `
    <div class="glass-card">
      <div class="flex-between" style="margin-bottom:1rem">
        <h3 style="display:flex;align-items:center;gap:0.5rem"><i class="fas fa-wand-magic-sparkles" style="color:#818cf8"></i> Optimized Prompt</h3>
        <button class="btn-ghost" onclick="copyText(this)"><i class="fas fa-copy"></i></button>
      </div>
      <div style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.05);border-radius:0.75rem;padding:1rem">
        <pre style="font-size:0.875rem;color:#d1d5db;line-height:1.6;white-space:pre-wrap;font-family:var(--font-sans)">${optimized}</pre>
      </div>
      <div style="display:flex;align-items:center;gap:1rem;margin-top:1rem">
        <span class="tag tag-green"><span class="dot dot-green"></span> Enhanced</span>
        <span class="tag tag-indigo"><span class="dot dot-indigo"></span> 342 tokens</span>
        <span class="tag tag-amber"><span class="dot dot-amber"></span> +45% quality</span>
      </div>
    </div>
  `;
}

function copyText(btn) {
  const text = btn.closest('.glass-card').querySelector('pre').textContent;
  navigator.clipboard.writeText(text);
  btn.innerHTML = '<i class="fas fa-check" style="color:#22c55e"></i>';
  setTimeout(() => { btn.innerHTML = '<i class="fas fa-copy"></i>'; }, 2000);
}

// ============================================================
// RENDER STATS CARDS
// ============================================================
function renderStats(containerId, delayBase) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const stats = [
    { icon: 'fa-chart-simple', label: 'Total Prompts', value: analyticsData.totalPrompts.toLocaleString(), color: 'from-indigo-500 to-purple-600' },
    { icon: 'fa-brain', label: 'Best Model', value: analyticsData.bestModel, color: 'from-emerald-500 to-teal-600' },
    { icon: 'fa-bullseye', label: 'Avg. Accuracy', value: `${analyticsData.averageAccuracy}%`, color: 'from-cyan-500 to-blue-600' },
    { icon: 'fa-bolt', label: 'Success Rate', value: `${analyticsData.successRate}%`, color: 'from-amber-500 to-orange-600' },
    { icon: 'fa-gauge-high', label: 'Token Usage', value: `${(analyticsData.tokenUsage / 1000000).toFixed(1)}M`, color: 'from-pink-500 to-rose-600' },
    { icon: 'fa-stopwatch', label: 'Avg Response', value: `${analyticsData.avgResponseTime}s`, color: 'from-violet-500 to-purple-600' },
  ];
  container.innerHTML = stats.map((s, i) => `
    <div class="glass-card stat-card" style="animation:fadeUp 0.6s ease ${(delayBase || 0) + i * 0.08}s forwards;opacity:0">
      <div class="stat-icon" style="background:linear-gradient(135deg,${s.color.replace('from-','').replace(' to-',',').replace(/-/g,' ')})"><i class="fas ${s.icon}"></i></div>
      <p class="stat-value">${s.value}</p>
      <p class="stat-label">${s.label}</p>
    </div>
  `).join('');
}

// ============================================================
// RENDER TEMPLATES
// ============================================================
function renderTemplateButtons(container, onSelect) {
  if (!container) return;
  let html = '<div class="glass-card"><h3 style="margin-bottom:1rem;font-size:0.9375rem">Prompt Templates</h3><div class="template-categories">';
  Object.keys(promptTemplates).forEach(key => {
    html += `<button class="template-cat" data-cat="${key}" onclick="selectTemplateCat('${key}', this)"><i class="fas ${categoryIcons[key]}"></i> ${categoryLabels[key]}</button>`;
  });
  html += '</div><div class="template-list" id="tlist-' + (container.className || 'main') + '"></div></div>';
  container.innerHTML = html;
  const firstKey = Object.keys(promptTemplates)[0];
  const firstBtn = container.querySelector(`.template-cat[data-cat="${firstKey}"]`);
  if (firstBtn) {
    firstBtn.classList.add('active');
    const c = categoryColors[firstKey];
    firstBtn.style.background = `linear-gradient(135deg, ${c.replace('from-','').replace(' to-',',')})`;
    firstBtn.style.color = 'white';
    firstBtn.style.borderColor = 'transparent';
  }
  renderTemplateList(firstKey, container.querySelector('.template-list'), null);
}

function selectTemplateCat(key, btn) {
  document.querySelectorAll('.template-cat').forEach(b => {
    b.classList.remove('active');
    b.style.background = '';
    b.style.color = '';
  });
  btn.classList.add('active');
  const c = categoryColors[key] || 'from-indigo-500 to-purple-600';
  btn.style.background = `linear-gradient(135deg, ${c.replace('from-','').replace(' to-',',')})`;
  btn.style.color = 'white';
  btn.style.borderColor = 'transparent';
  let list = btn.closest('.glass-card')?.querySelector('.template-list');
  if (list) renderTemplateList(key, list, null);
}

function renderTemplateList(cat, listEl, onSelect) {
  if (!listEl) return;
  const templates = promptTemplates[cat] || [];
  listEl.innerHTML = templates.map((t, i) => `
    <button class="template-item" onclick="selectTemplate('${t.prompt.replace(/'/g, "\\'")}', this)" style="animation:fadeUp 0.3s ease ${i * 0.05}s forwards;opacity:0">
      <div><p>${t.title}</p><span>${t.prompt.substring(0, 50)}...</span></div>
      <i class="fas fa-chevron-right"></i>
    </button>
  `).join('');
}

function selectTemplate(prompt, btn) {
  const page = btn.closest('.page');
  const ta = page ? page.querySelector('textarea') : document.querySelector('.dash-main textarea');
  if (ta) ta.value = prompt;
}

// ============================================================
// RENDER QUALITY SCORES
// ============================================================
function renderQualityScores(container) {
  if (!container) return;
  const allScores = getQualityScores();
  container.innerHTML = llmModels.map((m, i) => {
    const scores = allScores[m.id];
    if (!scores) return '';
    const avg = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length);
    return `
      <div class="glass-card score-card" style="border-color:${m.color}30;animation:fadeUp 0.6s ease ${i * 0.1}s forwards;opacity:0">
        <div class="score-header">
          <div class="score-model">
            <span>${m.icon}</span>
            <div><p>${m.name}</p><small>Overall: <strong>${avg}%</strong></small></div>
          </div>
          <div class="score-avg neon-text">${avg}</div>
        </div>
        <div class="score-circles">
          ${Object.entries(scores).map(([key, val], j) => {
            const r = 40, circ = 2 * Math.PI * r, off = circ - (val / 100) * circ;
            return `
              <div class="score-circle-wrap">
                <div class="score-circle-svg">
                  <svg viewBox="0 0 100 100">
                    <circle class="bg-circle" cx="50" cy="50" r="${r}"/>
                    <circle class="fg-circle" cx="50" cy="50" r="${r}" stroke="${m.color}" stroke-dasharray="${circ}" stroke-dashoffset="${circ}" id="sc-${m.id}-${key}"/>
                  </svg>
                  <div class="score-circle-value">${val}%</div>
                </div>
                <span class="score-circle-label">${key.charAt(0).toUpperCase() + key.slice(1)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');
  setTimeout(() => {
    llmModels.forEach(m => {
      const scores = allScores[m.id];
      if (!scores) return;
      const r = 40, circ = 2 * Math.PI * r;
      Object.entries(scores).forEach(([key, val]) => {
        const el = document.getElementById(`sc-${m.id}-${key}`);
        if (el) el.style.strokeDashoffset = circ - (val / 100) * circ;
      });
    });
  }, 100);
}

// ============================================================
// RENDER AGENT WORKFLOW
// ============================================================
function renderAgentWorkflow(container) {
  if (!container) return;
  const agents = [
    { icon: 'fa-wand-magic-sparkles', title: 'Prompt Optimizer', desc: 'Enhancing your prompt with AI', color: 'from-indigo-500 to-purple-600', time: '0.3s' },
    { icon: 'fa-robot', title: 'LLM Analyzer', desc: 'Querying multiple models', color: 'from-cyan-500 to-blue-600', time: '0.8s' },
    { icon: 'fa-shield-check', title: 'Hallucination Check', desc: 'Verifying response safety', color: 'from-emerald-500 to-teal-600', time: '0.5s' },
    { icon: 'fa-star', title: 'Final Scoring', desc: 'Calculating quality metrics', color: 'from-amber-500 to-orange-600', time: '0.2s' },
  ];
  container.innerHTML = `
    <div class="glass-card agent-card">
      <h3 style="display:flex;align-items:center;gap:0.5rem;margin-bottom:1.5rem"><i class="fas fa-wand-magic-sparkles" style="color:#818cf8"></i> AI Agent Pipeline</h3>
      <div class="agent-pipeline">
        <div class="agent-line"></div>
        <div class="agent-steps">
          ${agents.map((a, i) => `
            <div class="agent-step" style="animation:slideLeft 0.6s ease ${i * 0.2}s forwards;opacity:0">
              <div class="agent-step-icon" style="background:linear-gradient(135deg,${a.color.replace('from-','').replace(' to-',',').replace(/-/g,' ')})">
                <i class="fas ${a.icon}"></i>
                <div style="background:linear-gradient(135deg,${a.color.replace('from-','').replace(' to-',',').replace(/-/g,' ')})"></div>
              </div>
              <div class="agent-step-body">
                <div class="agent-step-header"><p>${a.title}</p><span>${a.time}</span></div>
                <p>${a.desc}</p>
                <div class="agent-progress"><div class="agent-progress-fill" style="background:linear-gradient(135deg,${a.color.replace('from-','').replace(' to-',',').replace(/-/g,' ')})"></div></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  setTimeout(() => {
    container.querySelectorAll('.agent-progress-fill').forEach(el => { el.style.width = '100%'; });
  }, 300);
}

// ============================================================
// RENDER SAFETY CHECKS
// ============================================================
function renderSafetyChecks(container) {
  if (!container) return;
  container.innerHTML = llmModels.map((m, i) => {
    const data = getHallucinationData()[m.id];
    if (!data) return '';
    const riskColor = data.risk === 'very_low' || data.risk === 'low' ? 'from-emerald-500 to-teal-500' : data.risk === 'medium' ? 'from-amber-500 to-orange-500' : 'from-red-500 to-rose-500';
    const riskIcon = data.risk === 'very_low' || data.risk === 'low' ? 'fa-shield-check' : data.risk === 'medium' ? 'fa-triangle-exclamation' : 'fa-circle-exclamation';
    return `
      <div class="glass-card safety-card" style="animation:fadeIn 0.5s ease ${i * 0.15}s forwards;opacity:0">
        <div class="safety-header"><h4><i class="fas fa-shield-halved" style="color:#818cf8"></i> ${m.name} Safety Check</h4><span style="font-size:1.25rem">${m.icon}</span></div>
        <div class="safety-trust"><span>Trust Score</span><div style="display:flex;align-items:center;gap:0.5rem"><div class="safety-bar"><div class="safety-bar-fill" style="width:0;background:linear-gradient(135deg,${riskColor.replace('from-','').replace(' to-',',').replace(/-/g,' ')})" id="trust-${m.id}"></div></div><strong style="font-size:0.8125rem">${data.trustScore}%</strong></div></div>
        <div class="safety-risk"><i class="fas ${riskIcon}" style="color:${data.risk === 'very_low' || data.risk === 'low' ? '#22c55e' : '#f59e0b'}"></i><span>Risk Level: <strong>${data.risk.replace('_', ' ')}</strong></span></div>
        ${data.flags.length ? data.flags.map(f => `<div class="safety-flag"><i class="fas fa-triangle-exclamation"></i> ${f.replace(/_/g, ' ')}</div>`).join('') : ''}
        ${data.warnings.length ? data.warnings.map(w => `<div class="safety-warning"><i class="fas fa-circle-info"></i> ${w.replace(/_/g, ' ')}</div>`).join('') : ''}
        ${data.flags.length === 0 && data.warnings.length === 0 ? '<div class="safety-clean"><i class="fas fa-circle-check"></i> No issues detected - response appears safe and factual</div>' : ''}
      </div>
    `;
  }).join('');
  setTimeout(() => {
    llmModels.forEach(m => {
      const data = getHallucinationData()[m.id];
      if (data) {
        const el = document.getElementById(`trust-${m.id}`);
        if (el) el.style.width = data.trustScore + '%';
      }
    });
  }, 500);
}

// ============================================================
// RENDER LLM RESULTS
// ============================================================
function renderLLMResults(prompt) {
  const grid = document.getElementById('llmGrid');
  if (!grid) return;
  grid.innerHTML = llmModels.map((m, i) => `
    <div class="glass-card llm-card" style="border-top-color:${m.color};animation:fadeUp 0.6s ease ${i * 0.1 + 0.3}s forwards;opacity:0">
      <div class="llm-card-header">
        <div class="llm-card-info">
          <div class="llm-icon">${m.icon}</div>
          <div><p class="llm-name">${m.name}</p><p class="llm-provider">${m.provider}</p></div>
        </div>
        <button class="icon-btn" onclick="copyLLM('${m.id}')"><i id="copy-${m.id}" class="fas fa-copy"></i></button>
      </div>
      <div class="llm-card-body" id="llmBody-${m.id}">
        <div class="llm-skeleton">
          <div class="skel-line"></div>
          <div class="skel-line" style="width:75%"></div>
          <div class="skel-line" style="width:85%"></div>
        </div>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    llmModels.forEach((m, i) => {
      setTimeout(() => {
        const body = document.getElementById(`llmBody-${m.id}`);
        if (!body) return;
        const response = getLLMResponse(m.id, prompt);
        body.textContent = '';
        let idx = 0;
        function typeResponse() {
          if (idx < response.length) {
            body.textContent += response[idx];
            idx++;
            setTimeout(typeResponse, 5);
          }
        }
        typeResponse();
      }, i * 300 + 500);
    });
  }, 500);
}

function copyLLM(id) {
  const text = document.getElementById(`llmBody-${id}`)?.textContent;
  if (!text) return;
  navigator.clipboard.writeText(text);
  const icon = document.getElementById(`copy-${id}`);
  if (icon) { icon.className = 'fas fa-check'; icon.style.color = '#22c55e'; }
  setTimeout(() => { if (icon) { icon.className = 'fas fa-copy'; icon.style.color = ''; } }, 2000);
}

// ============================================================
// SUBMIT COMPARE (Compare page)
// ============================================================
function submitCompare() {
  const prompt = document.getElementById('compareInput').value;
  if (!prompt.trim()) return;
  document.getElementById('compareResults').style.display = 'block';
  renderLLMResults(prompt);
  renderQualityScores(document.getElementById('scoresGridCompare'));
  renderSafetyChecks(document.getElementById('hallucinationChecks'));
  renderModelDetails();
  renderTemplateButtons(document.querySelector('.templates-compare'), (text) => {
    document.getElementById('compareInput').value = text;
    updateCompareCount(document.getElementById('compareInput'));
  });
}

function renderModelDetails() {
  const container = document.getElementById('modelDetails');
  if (!container) return;
  container.innerHTML = llmModels.map(m => `
    <div class="md-item"><span>${m.icon}</span><div><p>${m.name}</p><small>${m.provider}</small></div></div>
  `).join('');
}

// ============================================================
// RENDER DASHBOARD CONTENT
// ============================================================
function renderDashboardContent() {
  renderStats('statsGrid', 0);
  renderStats('analyticsStatsGrid', 0);
  renderTemplateButtons(document.querySelector('.templates-section'), (text) => {
    document.getElementById('mainPrompt').value = text;
    updateCharCount(document.getElementById('mainPrompt'));
  });
  renderTemplateButtons(document.querySelector('.templates-opt'), (text) => {
    document.getElementById('optInput').value = text;
    updateOptCharCount(document.getElementById('optInput'));
  });
  renderTemplateButtons(document.querySelector('.templates-compare'), (text) => {
    document.getElementById('compareInput').value = text;
    updateCompareCount(document.getElementById('compareInput'));
  });
  renderRankings();
  renderInsights();
  switchPage('dashboard');
}

// ============================================================
// RENDER ANALYTICS CHARTS
// ============================================================
let chartInstances = {};

function renderAnalyticsCharts() {
  renderStats('analyticsStatsGrid', 0);
  renderRankings();
  renderInsights();
  setTimeout(() => {
    if (typeof Chart === 'undefined') return;
    Object.values(chartInstances).forEach(c => { try { c.destroy(); } catch(e) {} });
    chartInstances = {};

    const chartOpts = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#9ca3af', font: { size: 11 } } },
        tooltip: { backgroundColor: '#1a1a2e', borderColor: 'rgba(99,102,241,0.3)', borderWidth: 1, titleColor: '#999', bodyColor: '#fff' }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#666', font: { size: 11 } } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#666', font: { size: 11 } } }
      }
    };

    // Daily Chart
    const dailyCtx = document.getElementById('dailyChart');
    if (dailyCtx) {
      chartInstances.daily = new Chart(dailyCtx, {
        type: 'bar',
        data: {
          labels: analyticsData.dailyPrompts.map(d => d.date),
          datasets: [{ label: 'Prompts', data: analyticsData.dailyPrompts.map(d => d.prompts), backgroundColor: '#6366f1', borderRadius: 4 }]
        },
        options: { ...chartOpts, indexAxis: 'x' }
      });
    }

    // Model Performance
    const modelCtx = document.getElementById('modelChart');
    if (modelCtx) {
      chartInstances.model = new Chart(modelCtx, {
        type: 'bar',
        data: {
          labels: analyticsData.modelPerformance.map(m => m.name),
          datasets: [
            { label: 'Accuracy', data: analyticsData.modelPerformance.map(m => m.accuracy), backgroundColor: '#6366f1', borderRadius: 4 },
            { label: 'Speed', data: analyticsData.modelPerformance.map(m => m.speed), backgroundColor: '#06b6d4', borderRadius: 4 },
            { label: 'Usage %', data: analyticsData.modelPerformance.map(m => m.usage), backgroundColor: '#d946ef', borderRadius: 4 },
          ]
        },
        options: { ...chartOpts, scales: { ...chartOpts.scales, y: { ...chartOpts.scales.y, min: 0, max: 100 } } }
      });
    }

    // Response Time
    const respCtx = document.getElementById('responseChart');
    if (respCtx) {
      chartInstances.response = new Chart(respCtx, {
        type: 'line',
        data: {
          labels: analyticsData.responseTimes.map(d => d.time),
          datasets: [
            { label: 'GPT-4', data: analyticsData.responseTimes.map(d => d.gpt4), borderColor: '#6366f1', backgroundColor: 'transparent', tension: 0.4, pointRadius: 0 },
            { label: 'Gemini', data: analyticsData.responseTimes.map(d => d.gemini), borderColor: '#06b6d4', backgroundColor: 'transparent', tension: 0.4, pointRadius: 0 },
            { label: 'Claude', data: analyticsData.responseTimes.map(d => d.claude), borderColor: '#d946ef', backgroundColor: 'transparent', tension: 0.4, pointRadius: 0 },
            { label: 'Llama', data: analyticsData.responseTimes.map(d => d.llama), borderColor: '#8b5cf6', backgroundColor: 'transparent', tension: 0.4, pointRadius: 0 },
          ]
        },
        options: chartOpts
      });
    }

    // Usage Pie
    const usageCtx = document.getElementById('usageChart');
    if (usageCtx) {
      chartInstances.usage = new Chart(usageCtx, {
        type: 'doughnut',
        data: {
          labels: analyticsData.modelPerformance.map(m => m.name),
          datasets: [{ data: analyticsData.modelPerformance.map(m => m.usage), backgroundColor: ['#6366f1', '#06b6d4', '#d946ef', '#8b5cf6'], borderWidth: 0 }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: '#9ca3af', font: { size: 11 } } },
            tooltip: { backgroundColor: '#1a1a2e', borderColor: 'rgba(99,102,241,0.3)', borderWidth: 1, bodyColor: '#fff' }
          }
        }
      });
    }
  }, 200);
}

// ============================================================
// RENDER RANKINGS
// ============================================================
function renderRankings() {
  const container = document.getElementById('rankingsList');
  if (!container) return;
  const rankings = [
    { name: 'GPT-4', rank: 1, score: 95, color: 'from-indigo-500 to-purple-500' },
    { name: 'Claude 3', rank: 2, score: 93, color: 'from-amber-500 to-orange-500' },
    { name: 'Gemini Pro', rank: 3, score: 90, color: 'from-blue-500 to-cyan-500' },
    { name: 'Llama 3', rank: 4, score: 86, color: 'from-purple-500 to-pink-500' },
  ];
  container.innerHTML = rankings.map((m, i) => `
    <div class="rank-item" style="animation:fadeUp 0.5s ease ${i * 0.1}s forwards;opacity:0">
      <div class="rank-num" style="background:linear-gradient(135deg,${m.color.replace('from-','').replace(' to-',',').replace(/-/g,' ')})">#${m.rank}</div>
      <div class="rank-info">
        <div class="rank-header"><span>${m.name}</span><small>${m.score}%</small></div>
        <div class="rank-bar"><div class="rank-fill" style="width:0;background:linear-gradient(135deg,${m.color.replace('from-','').replace(' to-',',').replace(/-/g,' ')})" id="rank-${i}"></div></div>
      </div>
    </div>
  `).join('');
  setTimeout(() => {
    rankings.forEach((m, i) => {
      const el = document.getElementById(`rank-${i}`);
      if (el) el.style.width = m.score + '%';
    });
  }, 500);
}

// ============================================================
// RENDER INSIGHTS
// ============================================================
function renderInsights() {
  const container = document.getElementById('insightsList');
  if (!container) return;
  const insights = [
    { label: 'Best time to run prompts', value: '10:00 AM - 2:00 PM', desc: 'Lowest latency window', color: '#22c55e' },
    { label: 'Most accurate model', value: 'GPT-4 (95%)', desc: 'Highest overall accuracy', color: '#818cf8' },
    { label: 'Fastest responder', value: 'Gemini Pro (0.8s)', desc: 'Quickest average response', color: '#22d3ee' },
    { label: 'Token efficiency', value: 'Claude 3', desc: 'Best token-to-quality ratio', color: '#f59e0b' },
  ];
  container.innerHTML = insights.map((ins, i) => `
    <div class="insight-item" style="animation:fadeUp 0.5s ease ${i * 0.1}s forwards;opacity:0">
      <p>${ins.label}</p>
      <p class="insight-value" style="color:${ins.color}">${ins.value}</p>
      <p>${ins.desc}</p>
    </div>
  `).join('');
}

// ============================================================
// HISTORY
// ============================================================
// Pre-populate some history items
(function initHistory() {
  const container = document.getElementById('historyList');
  if (!container) return;
  const items = [
    { prompt: 'Write a blog post about AI advancements in healthcare', model: 'GPT-4', time: '2 hours ago', score: 95 },
    { prompt: 'Explain quantum computing to a 10-year-old', model: 'Claude 3', time: '5 hours ago', score: 93 },
    { prompt: 'Generate React component for data table', model: 'Gemini Pro', time: '1 day ago', score: 90 },
  ];
  container.innerHTML = items.map(item => `
    <div class="history-item">
      <div><p style="font-size:0.875rem;font-weight:500">${item.prompt}</p><p style="font-size:0.75rem;color:#6b7280">${item.model} · ${item.time}</p></div>
      <span class="tag tag-green"><span class="dot dot-green"></span> ${item.score}%</span>
    </div>
  `).join('');
})();

// ============================================================
// INIT TEMPLATES ON LOAD
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Templates are rendered when dashboard is shown
  renderRankings();
  renderInsights();
});
