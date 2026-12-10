import { NextResponse } from 'next/server'
import { siteOrigin } from '@/lib/oauth'

export const dynamic = 'force-dynamic'

export function GET(request: Request) {
  const base = siteOrigin(request)
  return NextResponse.json(
    {
      protocol_version: '1.0',
      organization: { name: 'SWSH', domain: new URL(base).host },
      agent: {
        protocols: [
          {
            type: 'conciergeprotocol.org/cap',
            endpoint: `${base}/cap/v1`,
            description: 'Products, the bag, and orders',
          },
        ],
      },
      extensions: {
        'conciergeprotocol.org/cap': [{ version: '1' }],
      },
    },
    { headers: { 'Cache-Control': 'public, max-age=300' } },
  )
}
