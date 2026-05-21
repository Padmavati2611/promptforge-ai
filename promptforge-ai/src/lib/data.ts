export const promptTemplates = {
  coding: [
    { title: 'Code Review', prompt: 'Review the following code for bugs, performance issues, and best practices:' },
    { title: 'Generate Function', prompt: 'Write a clean, well-documented function that:' },
    { title: 'Debug Assistant', prompt: 'I\'m getting this error. Help me debug and fix it:' },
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

export const llmModels = [
  { id: 'gpt4', name: 'GPT-4', provider: 'OpenAI', icon: '🤖', color: '#10a37f' },
  { id: 'gemini', name: 'Gemini Pro', provider: 'Google', icon: '🧠', color: '#4285f4' },
  { id: 'claude', name: 'Claude 3', provider: 'Anthropic', icon: '🌿', color: '#d97706' },
  { id: 'llama', name: 'Llama 3', provider: 'Meta', icon: '🦙', color: '#8b5cf6' },
];

export function optimizePrompt(prompt: string) {
  const prefixes = [
    "Please provide a comprehensive and detailed response to the following. Ensure your answer is well-structured, accurate, and insightful.",
    "Act as an expert in this domain. Provide a thorough analysis with specific examples and actionable insights.",
    "Generate a high-quality, professional response. Focus on clarity, depth, and practical applicability.",
    "As an industry-leading specialist, provide an in-depth response that demonstrates expertise and nuanced understanding.",
  ];
  const suffix = "\n\nContext & Requirements:\n- Be specific and detailed\n- Use examples where relevant\n- Structure the response clearly\n- Cite sources when possible\n- Consider edge cases";
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  return `${prefix}\n\n${prompt}${suffix}`;
}

export function getLLMResponse(model: string, prompt: string) {
  const responses: Record<string, string> = {
    gpt4: `# Analysis Response\n\n## Key Findings\n\nBased on my analysis of "${prompt.substring(0, 50)}...", I've identified several important considerations:\n\n1. **Context Matters**: The effectiveness depends heavily on the specific use case and target audience.\n\n2. **Best Practices**: Industry standards suggest approaching this with a structured methodology.\n\n3. **Recommendations**: I recommend breaking down the problem into smaller, manageable components.\n\n## Detailed Breakdown\n\n\`\`\`json\n{\n  "approach": "systematic",\n  "confidence": 0.95,\n  "next_steps": ["analyze", "implement", "validate"]\n}\n\`\`\`\n\n> "The most effective solutions come from understanding the core problem deeply."\n\n### Action Items\n- Define clear objectives\n- Gather requirements\n- Prototype solutions\n- Iterate based on feedback`,
    gemini: `## Comprehensive Analysis\n\nI've examined your prompt and here's my detailed response:\n\n### Core Insights\n\nThe request regarding "${prompt.substring(0, 40)}..." requires a multi-faceted approach. Let me break it down:\n\n| Aspect | Priority | Complexity |\n|--------|----------|------------|\n| Research | High | Medium |\n| Planning | High | Low |\n| Execution | Medium | High |\n\n### Methodology\n1. **Discovery Phase** - Understand the requirements thoroughly\n2. **Strategy Development** - Create a comprehensive plan\n3. **Implementation** - Execute with precision\n\n### Key Considerations\n- **Scalability**: Ensure the solution can grow with needs\n- **Maintainability**: Code and processes should be clean\n- **Performance**: Optimize for speed and efficiency`,
    claude: `# Thoughtful Analysis\n\nI appreciate this prompt about "${prompt.substring(0, 45)}...". Let me offer a nuanced perspective.\n\n## Deep Dive\n\nThis is a complex topic that benefits from careful consideration. Here's my structured analysis:\n\n### Principles to Consider\n\n• **First Principles**: Break down to fundamental truths\n• **Systems Thinking**: Consider interconnected elements\n• **User-Centric**: Always prioritize the end-user experience\n\n### Recommended Framework\n\nI suggest using the **IDEAL** framework:\n- **I**dentify the core challenge\n- **D**evelop multiple approaches\n- **E**valuate trade-offs\n- **A**pply the best solution\n- **L**earn and iterate\n\n### Potential Pitfalls\n> Watch out for common mistakes like over-engineering or analysis paralysis.`,
    llama: `## Analysis Results\n\nHere's what I found for your prompt about "${prompt.substring(0, 35)}...":\n\n### Quick Summary\nThe optimal approach involves a combination of strategic planning and tactical execution.\n\n### Key Points\n\n1. **Foundation First**\n   - Establish solid groundwork\n   - Define success metrics\n   - Create feedback loops\n\n2. **Build Iteratively**\n   - Start with MVP\n   - Gather data\n   - Refine approach\n\n3. **Scale Intelligently**\n   - Automate where possible\n   - Monitor performance\n   - Optimize continuously\n\n### Verdict\n\n\`\`\`\nConfidence: 88%\nComplexity: Medium\nTime Estimate: 2-3 weeks\n\`\`\`\n\nThis approach has been validated across multiple similar scenarios.`,
  };
  return responses[model] || responses.gpt4;
}

export function getQualityScores() {
  return {
    gpt4: { accuracy: 95, clarity: 92, creativity: 88, relevance: 94, grammar: 98, speed: 85 },
    gemini: { accuracy: 90, clarity: 89, creativity: 85, relevance: 91, grammar: 93, speed: 92 },
    claude: { accuracy: 93, clarity: 95, creativity: 91, relevance: 89, grammar: 96, speed: 80 },
    llama: { accuracy: 86, clarity: 84, creativity: 82, relevance: 87, grammar: 90, speed: 88 },
  };
}

export function getHallucinationData() {
  return {
    gpt4: { risk: 'low', trustScore: 96, flags: [], warnings: [] },
    gemini: { risk: 'low', trustScore: 93, flags: ['vague_reference'], warnings: ['source_citation'] },
    claude: { risk: 'very_low', trustScore: 97, flags: [], warnings: [] },
    llama: { risk: 'medium', trustScore: 85, flags: ['unverified_claim', 'inconsistent_fact'], warnings: ['fact_check', 'source_verification'] },
  };
}

export const analyticsData = {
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
