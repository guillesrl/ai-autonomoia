const hosts = new Map([
  ['chatgpt.com', 'chatgpt'],
  ['chat.openai.com', 'chatgpt'],
  ['perplexity.ai', 'perplexity'],
  ['www.perplexity.ai', 'perplexity'],
  ['claude.ai', 'claude'],
  ['gemini.google.com', 'gemini'],
  ['copilot.microsoft.com', 'copilot'],
]);

export const aiSources = [...new Set(hosts.values())];
export const aiAgents = ['OAI-SearchBot', 'GPTBot', 'ChatGPT-User'];

export function aiReferral(referrer, page) {
  try {
    const from = new URL(referrer);
    if (from.protocol === 'https:' && hosts.has(from.hostname)) return hosts.get(from.hostname);
  } catch {}
  try {
    // OpenAI tags links from ChatGPT Search with this exact value.
    if (new URL(page).searchParams.get('utm_source') === 'chatgpt.com') return 'chatgpt';
  } catch {}
  return null;
}

export function declaredAiAgent(userAgent) {
  if (typeof userAgent !== 'string') return null;
  for (const agent of aiAgents) {
    if (new RegExp('(?:^|[ (;])' + agent + '(?:$|[ /;)])', 'i').test(userAgent)) return agent;
  }
  return null;
}
