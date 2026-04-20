'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { Chart, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js'
import { QUESTIONS, calcStats, getCounts } from '@/lib/questions'
import styles from './Overview.module.css'
import Link from 'next/link'

Chart.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

function HorizBar({ opts, counts, total }: { opts: string[], counts: Record<string,number>, total: number }) {
  const max = Math.max(...opts.map(o => counts[o]), 1)
  return (
    <div className={styles.hbars}>
      {opts.map(o => {
        const p = total ? Math.round(counts[o] / total * 100) : 0
        return (
          <div key={o} className={styles.hrow}>
            <div className={styles.hLabel}>{o}</div>
            <div className={styles.hTrack}>
              <div className={styles.hFill} style={{ width: `${Math.round(counts[o]/max*100)}%` }} />
            </div>
            <div className={styles.hPct}>{counts[o]}명 ({p}%)</div>
          </div>
        )
      })}
    </div>
  )
}

export default function OverviewClient() {
  const [allData, setAllData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/responses', { cache: 'no-store' })
      const json = await res.json()
      setAllData(json.data || [])
      setLastUpdated(new Date())
    } catch {}
    setLoading(false)
  }, [])

  useEffect(() => { fetchData() }, [fetchData])
  useEffect(() => {
    const id = setInterval(fetchData, 30000)
    return () => clearInterval(id)
  }, [fetchData])

  const stats = calcStats(allData)
  const activeClasses = new Set(allData.map(r => r.class_num)).size
  const maxClassCount = Math.max(
    ...Array.from({ length: 9 }, (_, i) => allData.filter(r => r.class_num === i + 1).length),
    1
  )

  return (
    <div>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>전체 현황</h1>
          <p className={styles.sub}>5학년 전체 독서 실태 통계</p>
        </div>
        <button className={styles.refreshBtn} onClick={fetchData} disabled={loading}>
          {loading ? '갱신 중...' : '🔄 새로고침'}
        </button>
      </div>

      {lastUpdated && (
        <p className={styles.updated}>
          마지막 갱신: {lastUpdated.toLocaleTimeString('ko-KR')} · 30초마다 자동 갱신
        </p>
      )}

      {/* 상단 요약 지표 */}
      <div className={styles.metrics}>
        <div className={styles.met}>
          <div className={styles.metVal}>{stats?.n ?? 0}</div>
          <div className={styles.metLbl}>전체 응답자</div>
        </div>
        <div className={styles.met}>
          <div className={styles.metVal}>{activeClasses}</div>
          <div className={styles.metLbl}>참여 학급</div>
        </div>
        <div className={styles.met}>
          <div className={styles.metVal} style={{ color: '#1D9E75' }}>{stats?.avgB ?? '-'}권</div>
          <div className={styles.metLbl}>평균 독서량/주</div>
        </div>
        <div className={styles.met}>
          <div className={styles.metVal} style={{ color: '#1D9E75' }}>{stats?.enjoyPct ?? '-'}%</div>
          <div className={styles.metLbl}>독서 즐긴다</div>
        </div>
      </div>

      {/* 학급별 카드 */}
      <div className={styles.sectionLabel}>학급별 참여 현황</div>
      <div className={styles.classGrid}>
        {Array.from({ length: 9 }, (_, i) => i + 1).map(cls => {
          const d = allData.filter(r => r.class_num === cls)
          const s = calcStats(d)
          const pct = Math.round(d.length / maxClassCount * 100)
          return (
            <Link href={`/compare?class=${cls}`} key={cls} className={styles.classCard}>
              <div className={styles.ccTop}>
                <span className={styles.ccName}>{cls}반</span>
                <span className={styles.ccCount}>{d.length}명</span>
              </div>
              <div className={styles.ccBar}>
                <div className={styles.ccFill} style={{ width: `${pct}%` }} />
              </div>
              <div className={styles.ccStats}>
                <span>평균 {s?.avgB ?? '-'}권/주</span>
                <span>즐겁다 {s?.enjoyPct ?? 0}%</span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* 전체 문항별 통계 */}
      <div className={styles.sectionLabel} style={{ marginTop: '1.5rem' }}>문항별 전체 통계</div>
      {loading && allData.length === 0 ? (
        <div className={styles.empty}>데이터를 불러오는 중...</div>
      ) : allData.length === 0 ? (
        <div className={styles.empty}>아직 응답이 없습니다. 설문을 먼저 진행해 주세요.</div>
      ) : (
        QUESTIONS.map((q, i) => {
          const counts = getCounts(allData, q.id, q.opts)
          return (
            <div key={q.id} className={styles.card}>
              <div className={styles.cardQNum}>Q{i + 1}</div>
              <div className={styles.cardQText}>{q.text}</div>
              <HorizBar opts={q.opts} counts={counts} total={allData.length} />
            </div>
          )
        })
      )}
    </div>
  )
}
