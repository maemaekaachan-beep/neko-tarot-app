const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5';
const MAX_CHARS = 6000;

export default async function handler(req, res) {
  // CORSヘッダー
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // 受け取る中身の形と長さを制限する
  const body = req.body || {};
  const { messages, system } = body;
  const okMessages =
    Array.isArray(messages) &&
    messages.length >= 1 &&
    messages.length <= 10 &&
    messages.every(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.length <= MAX_CHARS
    );
  if (!okMessages) {
    return res.status(400).json({ error: 'Bad request' });
  }

  const payload = {
    model: MODEL,
    max_tokens: Math.min(Math.max(Number(body.max_tokens) || 0, 1500), 4000),
    messages,
  };
  if (typeof system === 'string' && system.length <= MAX_CHARS) {
    payload.system = system;
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (Array.isArray(data.content)) data.content = data.content.filter(b => b.type === 'text');
    res.status(response.status).json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
