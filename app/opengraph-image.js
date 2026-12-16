import { ImageResponse } from 'next/og'

export const alt = 'FOKOUA PAUL EMMANUEL - Backend & Full-Stack Software Engineer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #071318 0%, #0b1f27 55%, #0f2f39 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '9999px',
              backgroundColor: '#14b8a6',
            }}
          />
          <span
            style={{
              fontSize: '22px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#5eead4',
            }}
          >
            paulfokoua-dev.vercel.app
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.08,
              color: '#ffffff',
            }}
          >
            FOKOUA PAUL EMMANUEL
          </div>
          <div
            style={{
              fontSize: '36px',
              fontWeight: 600,
              color: '#2dd4bf',
            }}
          >
            Backend &amp; Full-Stack Software Engineer
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(94, 234, 212, 0.22)',
            paddingTop: '28px',
          }}
        >
          <div
            style={{
              fontSize: '24px',
              fontWeight: 500,
              color: '#cbd5e1',
            }}
          >
            Node.js · TypeScript · Python · React · Next.js · AI Systems (LLMs, RAG)
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
