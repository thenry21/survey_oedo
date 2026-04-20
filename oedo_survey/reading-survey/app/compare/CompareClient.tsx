'use client'
import { useState, useEffect, useCallback } from 'react'
import { QUESTIONS, calcStats, getCounts, pct } from '@/lib/questions'
import CompareBar from '@/components/CompareBar'
import styles from './Compare.module.css'

export default function CompareClient({ initialClass }: { initialClass?: number | null }) {
  const [selectedClass, setSelectedClass] = useState<number | null>(initialClass ?? null)
  const [allData, setAllData] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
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

  // 30초마다 자동 갱신
  useEffect(() => {
    const id = setInterval(fetchData, 30000)
    return () => clearInterval(id)
  }, [fetchData])

  const classData = selectedClass ? allData.filter(r => r.class_num === selectedClass) : []
  const classStats = calcStats(classData)
  const allStats = calcStats(allData)

  return (
    <div>
      {/* 반 선택 */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>학급 비교</h1>
          <p className={styles.sub}>선택한 반과 5학년 전체 결과를 비교합니다</p>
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

      <div className={styles.sectionLabel}>비교할 학급을 선택하세요</div>
      <div className={styles.classPicker}>
        {Array.from({ length: 9 }, (_, i) => i + 1).map(n => {
          const cnt = allData.filter(r => r.class_num === n).length
          return (
            <button
              key={n}
              className={`${styles.classChip} ${selectedClass === n ? styles.selected : ''}`}
              onClick={() => setSelectedClass(n)}
            >
              <span className={styles.chipNum}>{n}반</span>
              <span className={styles.chipCnt}>{cnt}명</span>
            </button>
          )
        })}
      </div>

      {/* 선택 전 안내 */}
      {!selectedClass && (
        <div className={styles.empty}>
          위에서 비교할 학급을 선택하세요
        </div>
      )}

      {/* 비교 결과 */}
      {selectedClass && (
        <>
          {/* 요약 지표 */}
          <div className={styles.metrics}>
            <div className={styles.met}>
              <div className={styles.metVal}>{classStats?.n ?? 0}명</div>
              <div className={styles.metLbl}>{selectedClass}반 응답자</div>
            </div>
            <div className={styles.met}>
              <div className={styles.metVal}>{allStats?.n ?? 0}명</div>
              <div className={styles.metLbl}>5학년 전체</div>
            </div>
            <div className={styles.met}>
              <div className={styles.metVal} style={{ color: '#1D9E75' }}>
                {classStats?.avgB ?? '-'}권
              </div>
              <div className={styles.metLbl}>{selectedClass}반 평균 독서량/주</div>
            </div>
            <div className={styles.met}>
              <div className={styles.metVal} style={{ color: '#1D9E75' }}>
                {classStats?.enjoyPct ?? '-'}%
              </div>
              <div className={styles.metLbl}>{selectedClass}반 독서 즐긴다</div>
            </div>
          </div>

          {/* 범례 */}
          <div className={styles.legend}>
            <span><span className={styles.dot} style={{ background: '#1D9E75' }} />{selectedClass}반</span>
            <span><span className={styles.dot} style={{ background: '#9FE1CB' }} />5학년 전체</span>
          </div>

          {/* 문항별 비교 */}
          {classStats ? QUESTIONS.map((q, i) => {
            const cc = getCounts(classData, q.id, q.opts)
            const ac = getCounts(allData, q.id, q.opts)
            const cn = classData.length
            const an = allData.length

            return (
              <div key={q.id} className={styles.card}>
                <div className={styles.cardQNum}>Q{i + 1}</div>
                <div className={styles.cardQText}>{q.text}</div>
                <div className={styles.bars}>
                  {q.opts.map(opt => (
                    <CompareBar
                      key={opt}
                      label={opt}
                      classVal={pct(cc[opt], cn)}
                      totalVal={pct(ac[opt], an)}
                    />
                  ))}
                </div>
              </div>
            )
          }) : (
            <div className={styles.empty}>이 학급의 응답이 아직 없습니다.</div>
          )}
        </>
      )}
    </div>
  )
}
