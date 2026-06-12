import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { v1, v2, v3 } = await req.json()

  if (!v1 || !v2 || !v3) {
    return NextResponse.json({ error: 'All three interests required' }, { status: 400 })
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    console.error('[scan] ANTHROPIC_API_KEY is not set')
    return NextResponse.json({ error: 'ANTHROPIC_API_KEY not set' }, { status: 500 })
  }

  const body = {
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: 'You are a Solana ecosystem talent matcher. Match user interests to realistic Web3/Solana job roles. Return ONLY valid JSON — no markdown, no code fences, no explanation.',
    messages: [
      {
        role: 'user',
        content: `User interests: "${v1}", "${v2}", "${v3}". Suggest 3 fitting Solana ecosystem roles. Return ONLY a JSON array. Format: [{"title":"","company_type":"","salary_range":"","description":"","skills_needed":""}]`,
      },
    ],
  }

  console.log('[scan] Request body:', JSON.stringify(body, null, 2))

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(body),
    })

    const raw = await res.text()
    console.log('[scan] Anthropic status:', res.status)
    console.log('[scan] Anthropic response:', raw)

    if (!res.ok) {
      return NextResponse.json({ error: `Anthropic API ${res.status}: ${raw}` }, { status: 502 })
    }

    const data = JSON.parse(raw)
    const text = data.content?.[0]?.text ?? '[]'
    console.log('[scan] Extracted text:', text)

    // Strip any accidental markdown fences before parsing
    const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
    const roles = JSON.parse(cleaned)

    return NextResponse.json({ roles })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[scan] Error:', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
