import styles from '../css/Experience.module.css';
import modTechLab from '../assets/ModTechLabs.png';
import nameDibs from '../assets/NameDibs.png';
import snapOrder from '../assets/SnapOrder.png';
import usConec from '../assets/usConec.png';
import halliburton from '../assets/halliburton.png';
import tamu from '../assets/tamu.png';

export default function Experience() {
    return (
        <div className={styles.experience}>
            <div id="experience" className={styles.autoScrollPoint}></div>
            <h1 className={styles.experienceTitle}>Experience</h1>

            <ExperienceItem 
                title="Completion Tooling Engineering Intern"
                time="May 2026 - August 2026"
                company="Halliburton"
                description="Automated mandrel design calculations in Mathcad, cutting engineering time by about 60%. Rebuilt the Smart Thread and Universal Mandrel calculations with overall-length logic and automated validation; initial validation data estimated $42–$430 in material savings per mandrel. Standardized the 19AC non-FEA SOST design calculator around centralized inputs, guided program selection and a built-in performance envelope, with documentation ready for API audits. Also worked with a design engineer on an automated Mathcad verification tool that uses AI-generated test cases, reviewed by engineers before use."
                img={halliburton}
            />

            <ExperienceItem 
                title="Research & Teaching Assistant, Manufacturing Lab"
                time="January 2026 - Present"
                company="Texas A&M"
                description="Wrote standardized laboratory procedures for metrology and GD&T under Dr. Wayne Hung. Teach two lab sections of MMET 380 (Computer-Aided Manufacturing), coaching students through CAM and machining and grading their lab reports."
                img={tamu}
                imgBackground="#500000"
                imgContain
            />

            <ExperienceItem 
                title="Engineering Intern"
                time="May 2025 - August 2025"
                company="US Conec"
                description="Designed and implemented modular guarding, with part capture and containment, around each press's sprue-picker robot for a fleet of 200 injection molding presses. The design keeps operators safe without getting in their way, preserving operator access and allowing fast mold changeovers."
                img={usConec}
            />

            <ExperienceItem 
                title="Full Stack Developer"
                time="January 2023 - August 2023"
                company="SnapOrder"
                description="Worked directly with founder as sole developer to determine requirements; designed and developed website, APIs, and databases from scratch."
                img={snapOrder}
            />

            <ExperienceItem 
                title="Front-End Developer"
                time="June 2022 - December 2022"
                company="Name Dibs"
                description="Designed and programmed start-up’s website. Daily interaction with CEO and Lead Programmer provided exposure to business strategy, design optimization, and marketing."
                img={nameDibs}
            />

            <ExperienceItem 
                title="QA & UI Design Intern"
                time="May 2021 - August 2021"
                company="Mod Tech Labs"
                description="Conducted quality assurance testing, designed user interfaces, and documented existing Python code for the artificial intelligence start-up’s mobile and web applications."
                img={modTechLab}
            />

        </div>
    )
}

function ExperienceItem({
    title,
    time,
    company,
    description,
    img,
    imgBackground,
    imgContain,
}: {
    title: string;
    time: string;
    company: string;
    description: string;
    img?: string;
    imgBackground?: string;
    imgContain?: boolean;
}) {
    return (
        <div className={styles.experienceItem}>

            <div className={styles.experienceItemContent}>
                <h2>{title} | {company}</h2>
                <p className={styles.experienceItemTime}>{time}</p>
                <p>{description}</p>
            </div>

            {img && (
                <img
                    className={`${styles.experienceItemImage}${imgContain ? ` ${styles.experienceItemImageContain}` : ''}`}
                    src={img}
                    alt={title}
                    style={imgBackground ? { backgroundColor: imgBackground } : undefined}
                />
            )}
        </div>
    )
}
