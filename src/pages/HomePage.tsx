import reactLogo from '../assets/react.svg'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <section className={styles.home}>
      <img src={reactLogo} className={styles.logo} alt="React" />
    </section>
  )
}
