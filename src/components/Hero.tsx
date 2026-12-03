import styles from '../css/Hero.module.css';
import headshot from '../assets/profile-photo.png';
import resumePdf from '../assets/Hondo-Reilly-Resume.pdf';

export default function Hero() {
    return (
        <div id="about" className={styles.hero}>
            <img src={headshot} alt="Hondo Reilly" className={styles.headshot} />
            <div className={styles.heroContent}>
                <h3>Hello, I'm</h3>
                <h1>Hondo Reilly</h1>
                <ul>
                    <li>Texas A&M senior in Manufacturing and Mechanical Engineering Technology (MMET), 4.00 GPA, graduating December 2027.</li>
                    <li>Engineering internships at Halliburton and US Conec, plus hands-on CNC machining and software development experience.</li>
                    <li>Looking for manufacturing and mechanical engineering internships for Summer 2027.</li>
                </ul>
                <div className={styles.buttonContainer}>
                    <a href="#experience" className={styles.experienceButton}>See My Experience</a>
                    <p> |</p>
                    <a href={resumePdf} download={resumeFileName()} onClick={(e) => { e.currentTarget.download = resumeFileName(); }} className={styles.resumeButton}>Get My Resume</a>
                </div>
            </div>
        </div>
    )
}

// Download name includes the day it was downloaded, e.g. "Hondo-Reilly-Resume-12-3-26.pdf".
function resumeFileName() {
    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    return `Hondo-Reilly-Resume-${now.getMonth() + 1}-${now.getDate()}-${yy}.pdf`;
}
