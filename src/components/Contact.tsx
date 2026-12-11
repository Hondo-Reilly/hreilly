import { useState } from 'react';
import styles from '../css/Contact.module.css';

const email = 'hondoreilly@gmail.com';
const linkedInUrl = 'https://www.linkedin.com/in/hondo-reilly-172b17212/';

export default function Contact() {
    const [copied, setCopied] = useState(false);

    async function copyEmail() {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard access can be blocked; the mailto link still works.
        }
    }

    return (
        <div className={styles.contact}>
            <div id="contact" className={styles.autoScrollPoint}></div>
            <h1 className={styles.sectionTitle}>Contact</h1>
            <p className={styles.intro}>
                I'm looking for manufacturing and mechanical engineering internships for Summer 2027.
                The best way to reach me is by email or on LinkedIn.
            </p>

            <div className={styles.cards}>
                <div className={styles.card}>
                    <a className={styles.cardLink} href={`mailto:${email}`}>
                        <span className={`${styles.icon} ${styles.emailIcon}`} aria-hidden="true">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                        </span>
                        <span className={styles.cardText}>
                            <span className={styles.cardLabel}>Email</span>
                            <span className={styles.cardValue}>{email}</span>
                        </span>
                    </a>
                    <button
                        type="button"
                        className={styles.copyButton}
                        onClick={copyEmail}
                        aria-label={copied ? 'Email copied' : 'Copy email address'}
                        title={copied ? 'Copied' : 'Copy email address'}
                    >
                        {copied ? (
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="m5 12 5 5 9-10" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="9" y="9" width="12" height="12" rx="2" />
                                <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
                            </svg>
                        )}
                    </button>
                </div>

                <div className={styles.card}>
                    <a className={styles.cardLink} href={linkedInUrl} target="_blank" rel="noopener noreferrer">
                        <span className={`${styles.icon} ${styles.linkedInIcon}`} aria-hidden="true">
                            <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor">
                                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                            </svg>
                        </span>
                        <span className={styles.cardText}>
                            <span className={styles.cardLabel}>LinkedIn</span>
                            <span className={styles.cardValue}>Hondo Reilly</span>
                        </span>
                        <span className={styles.arrow} aria-hidden="true">↗</span>
                    </a>
                </div>
            </div>
        </div>
    )
}
