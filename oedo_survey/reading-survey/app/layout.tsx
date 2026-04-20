import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '5학년 독서 실태 조사',
  description: '초등학교 5학년 독서 실태 조사 및 학급별 통계',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
