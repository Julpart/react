import styles from './RangeSlider.module.css'

interface RangeSliderProps {
  label?: string
  min: number
  max: number
  step?: number
  value: [number, number]
  onChange: (value: [number, number]) => void
  formatValue?: (value: number) => string
}

export function RangeSlider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue = (num) => String(num),
}: RangeSliderProps) {
  const [minVal, maxVal] = value
  const total = max - min
  const minPercent = ((minVal - min) / total) * 100
  const maxPercent = ((maxVal - min) / total) * 100

  const handleMinChange = (val: number) => {
    onChange([Math.min(val, maxVal - step), maxVal])
  }

  const handleMaxChange = (val: number) => {
    onChange([minVal, Math.max(val, minVal + step)])
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        {label && <span className={styles.label}>{label}</span>}
        <span className={styles.values}>
          {formatValue(minVal)} - {formatValue(maxVal)}
        </span>
      </div>

      <div className={styles.slider}>
        <div className={styles.track} />
        <div
          className={styles.range}
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minVal}
          className={
            minVal > (min + max) / 2
              ? `${styles.input} ${styles.inputTop}`
              : styles.input
          }
          onChange={(event) => handleMinChange(Number(event.target.value))}
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxVal}
          className={styles.input}
          onChange={(event) => handleMaxChange(Number(event.target.value))}
        />
      </div>
    </div>
  )
}
