import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { v1, v2, v3 } = await req.json()

  if (!v1 || !v2 || !v3) {
    return NextResponse.json({ error: 'All three interests required' }, { status: 400 })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not set' }, { status: 500 })
  }

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: 'You are a Solana ecosystem talent matcher. Match user interests to realistic Web3/Solana job roles.',
        messages: [{
          role: 'user',
          content: `User interests: "${v1}", "${v2}", "${v3}". Suggest 3 fitting Solana ecosystem roles. Return ONLY a JSON array, no markdown. Format: [{"title":"","company_type":"","salary_range":"","description":"","skills_needed":""}]`,
        }],
      }),
    })

    if (!res.ok) throw new Error(`Anthropic API ${res.status}`)
    const data = await res.json()
    const roles = JSON.parse(data.content?.[0]?.text ?? '[]')
    return NextResponse.json({ roles })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
