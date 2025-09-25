import styles from './styles.module.css';


export function Footer() {
    return (
        <footer>
            <a href='#' className={styles.footer}>Entenda como funciona a técnica pomodoro</a>
            <a href='#' className={styles.footer}>Chronos Pomodoro &copy; {new Date().getFullYear() - 1} - Feito com ❤</a>
        </footer>
    )
}