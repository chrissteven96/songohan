import React from "react"
import styles from "./homePage.module.css"

const HomePage = () => {
    return (
        <React.Fragment>
            <div className={styles.container}>
            <h1>REVELACIÓN DE GÉNERO</h1>
            <div className={styles.hero} >
                <img src="/goku.png" alt="Hero" className={styles.heroImage} />
                <img src="/pan.png" alt="" className={styles.heroImage} />
            </div>

            <div className={styles.sobre}>
                <a href="/invitation"> <img src="/sobre.png" alt="" /></a>
            </div>
            <h3>clic en el sobre para abrir la invitación</h3>
            </div>
        </React.Fragment>
    )
}

export default HomePage