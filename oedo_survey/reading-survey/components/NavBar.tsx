'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './NavBar.module.css'

const TABS = [
  { href: '/survey',   label: '📝 설문하기' },
  { href: '/compare',  label: '🔍 학급 비교' },
  { href: '/overview', label: '📊 전체 현황' },
]

export default function NavBar() {
  const pathname = usePathname()
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <span className={styles.logo}>📖 독서 실태 조사</span>
        <div className={styles.tabs}>
          {TABS.map(t => (
            <Link
              key={t.href}
              href={t.href}
              className={`${styles.tab} ${pathname.startsWith(t.href) ? styles.active : ''}`}
            >
              {t.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}
