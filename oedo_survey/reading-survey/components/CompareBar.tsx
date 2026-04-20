import styles from './CompareBar.module.css'

type Props = {
  label: string
  classVal: number
  totalVal: number
  className?: string
}

export default function CompareBar({ label, classVal, totalVal, className }: Props) {
  return (
    <div className={`${styles.wrap} ${className || ''}`}>
      <div className={styles.lbl}>{label}</div>
      <div className={styles.pair}>
        <div className={styles.row}>
          <span className={styles.tag}>이 반</span>
          <div className={styles.track}>
            <div className={styles.fillClass} style={{ width: `${classVal}%` }} />
          </div>
          <span className={styles.pct}>{classVal}%</span>
        </div>
        <div className={styles.row}>
          <span className={styles.tag}>전체</span>
          <div className={styles.track}>
            <div className={styles.fillTotal} style={{ width: `${totalVal}%` }} />
          </div>
          <span className={styles.pct}>{totalVal}%</span>
        </div>
      </div>
    </div>
  )
}
