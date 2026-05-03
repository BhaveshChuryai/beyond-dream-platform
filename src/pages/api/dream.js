// src/pages/api/dream.js — server-side proxy, keeps API key off the client
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { dream } = req.body
  if (!dream || !dream.trim()) return res.status(400).json({ error: 'No dream provided' })

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY ?? '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `You are BEYOND — a cosmic motivational guide. Respond with ONLY:

✦ AFFIRMATION
[Two electric poetic lines for THIS person's specific dream.]

⚡ THIS WEEK — 3 BOLD MOVES
1. [Concrete action this week]
2. [Courageous real step]
3. [Slightly scary move that shifts trajectory]

🌟 COSMIC ECHO
[Real quote from someone who achieved something similar.]

Under 200 words. Raw. Electric. Personal.`,
        messages: [{ role: 'user', content: dream }],
      }),
    })

    const data = await response.json()
    if (!response.ok) return res.status(response.status).json({ error: data })
    const text = data.content?.[0]?.text ?? ''
    res.status(200).json({ text })
  } catch (err) {
    res.status(500).json({ error: String(err) })
  }
}
