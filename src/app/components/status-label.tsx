import React from "react"
import styles from "./active-label.module.css"

export interface ActiveLabel {
    children: React.ReactNode;
}

console.log(styles);
export default function ActiveLabel ({ children }: ActiveLabel) {
    return <span className={styles.label}>{children}</span>
}