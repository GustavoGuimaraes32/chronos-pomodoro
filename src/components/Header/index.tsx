import type React from "react";
import styles from './styles.module.css';

type HeaderProps = {
    children: React.ReactNode;
}

export function Header({ children }: HeaderProps) {
    return (
        <header>
            <h1 className={styles.header}>{children}</h1>
        </header>
    )
}