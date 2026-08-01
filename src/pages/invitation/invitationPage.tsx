import React from "react"
import styles from "./invitationPage.module.css"
import { useState, useEffect } from 'react'

const InvitationPage = () => {
    const [audioPlayed, setAudioPlayed] = useState(false)

    useEffect(() => {
        const audio = document.getElementById('background-music') as HTMLAudioElement
        if (audio) {
            audio.volume = 0.3
        }
    }, [])

    const handleUserInteraction = () => {
        const audio = document.getElementById('background-music') as HTMLAudioElement
        if (audio && audio.paused) {
            audio.play()
            setAudioPlayed(true)
        }
    }

    return (
        <React.Fragment>
            <div onClick={handleUserInteraction}>
                <audio id="background-music" loop>
                    <source src="/tema.mp3" type="audio/mpeg" />
                </audio>
                <div className={styles.container}>
                    <div className={styles.header}>
                        <h3 className={styles.title}>¡La espera está por terminar!</h3>
                        <div className={styles.headerImage}>
                            <img src="/goku.png" alt="Goku" className={styles.headerImage} />
                            <img src="/pan.png" alt="Pan" className={styles.headerImage} />
                        </div>

                        <p className={styles.subtitle}>¡el bebé está en camino y su poder aumenta!</p>
                        <p className={styles.subtitle}>¡Niña o niño? ¡ven a revelarlo junto a nosotros!</p>
                    </div>
                    <div className={styles.date}>

                        <div className={styles.decoratedText}>
                            <div className={styles.line}></div>
                            <h4>Agosto</h4>
                            <div className={styles.line}></div>
                        </div>
                        <div>
                            <h1>01</h1>

                        </div>
                        <div className={styles.decoratedText}>
                            <div className={styles.line}></div>
                            <h4>13:00</h4>
                            <div className={styles.line}></div>
                        </div>



                    </div>

                    <div className={styles.location}>
                        <div className={styles.locationIcon}>
                            <img src="/ubi.png" alt="Location" className={styles.locationIcon} />
                        </div>
                        <h1>En la casa de la tía Rosi</h1>

                    </div>
                     <p>¡Te esperamos!</p>



                </div>
            </div>
        </React.Fragment>
    )
}

export default InvitationPage