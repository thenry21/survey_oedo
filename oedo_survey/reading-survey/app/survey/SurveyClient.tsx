'use client'
import { useState } from 'react'
import { QUESTIONS } from '@/lib/questions'
import styles from './Survey.module.css'

type Answers = Record<string, string | string[]>

export default function SurveyClient() {
  const [classNum, setClassNum] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Answers>({})
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const answeredCount = QUESTIONS.filter(q => {
    const v = answers[q.id]
    return Array.isArray(v) ? v.length > 0 : !!v
  }).length
  const progress = Math.round(answeredCount / QUESTIONS.length * 100)
  const canSubmit = classNum !== null && answeredCount === QUESTIONS.length

  function onSingle(qid: string, val: string) {
    setAnswers(prev => ({ ...prev, [qid]: val }))
  }
  function onMulti(qid: string, val: string, checked: boolean) {
    setAnswers(prev => {
      const cur = (prev[qid] as string[] | undefined) || []
      const next = checked ? [...cur, val] : cur.filter(v => v !== val)
      return { ...prev, [qid]: next }
    })
  }

  async function handleSubmit() {
    if (!canSubmit) return
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ class_num: classNum, ...answers })
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setDone(true)
    } catch (e: any) {
      setError(e.message || '오류가 발생했습니다. 다시 시도해주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) return (
    <div className={styles.success}>
      <div className={styles.successIcon}>🎉</div>
      <h2>제출 완료!</h2>
      <p>{classNum}반으로 응답이 기록되었습니다.<br />학급 비교 탭에서 결과를 확인해 보세요.</p>
      <a href="/compare" className={styles.cta}>통계 보러 가기 →</a>
    </div>
  )

  return (
    <div>
      {/* 헤더 */}
      <div className={styles.hero}>
        <h1>📖 독서 실태 조사</h1>
        <p>여러분의 솔직한 답변이 소중한 데이터가 됩니다!</p>
      </div>

      {/* 반 선택 */}
      <div className={styles.section}>
        <div className={styles.sectionLabel}>내가 속한 반을 선택하세요</div>
        <div className={styles.classPicker}>
          {Array.from({ length: 9 }, (_, i) => i + 1).map(n => (
            <button
              key={n}
              className={`${styles.classChip} ${classNum === n ? styles.selected : ''}`}
              onClick={() => setClassNum(n)}
            >
              {n}반
            </button>
          ))}
        </div>
      </div>

      {/* 진행률 */}
      <div className={styles.progWrap}>
        <div className={styles.progBar}>
          <div className={styles.progFill} style={{ width: `${progress}%` }} />
        </div>
        <span className={styles.progText}>{answeredCount} / {QUESTIONS.length}</span>
      </div>

      {/* 문항 */}
      {QUESTIONS.map((q, i) => (
        <div key={q.id} className={styles.card}>
          <div className={styles.qNum}>질문 {i + 1}</div>
          <div className={styles.qText}>{q.text}</div>
          <div className={styles.opts}>
            {q.opts.map(opt => {
              const isSelected = q.type === 'm'
                ? ((answers[q.id] as string[] | undefined) || []).includes(opt)
                : answers[q.id] === opt
              return (
                <label key={opt} className={`${styles.opt} ${isSelected ? styles.optSel : ''}`}>
                  <input
                    type={q.type === 'm' ? 'checkbox' : 'radio'}
                    name={q.id}
                    value={opt}
                    checked={isSelected}
                    onChange={e => q.type === 'm'
                      ? onMulti(q.id, opt, e.target.checked)
                      : onSingle(q.id, opt)
                    }
                  />
                  {opt}
                </label>
              )
            })}
          </div>
        </div>
      ))}

      {error && <p className={styles.error}>{error}</p>}

      <button
        className={styles.submitBtn}
        disabled={!canSubmit || submitting}
        onClick={handleSubmit}
      >
        {submitting ? '제출 중...' : '제출하기'}
      </button>
    </div>
  )
}
