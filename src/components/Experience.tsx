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
                description={[
                    "Automated mandrel design calculations in Mathcad, cutting engineering time by about 60%.",
                    "Rebuilt the Smart Thread and Universal Mandrel calculations with overall-length logic and automated validation; initial validation data estimated $42–$430 in material savings per mandrel.",
                    "Standardized the 19AC non-FEA SOST design calculator around centralized inputs, guided program selection and a built-in performance envelope, with documentation ready for API audits.",
                    "Worked with a design engineer on an automated Mathcad verification tool that uses AI-generated test cases, reviewed by engineers before use.",
                ]}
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

            <div className={styles.earlierGroup}>
                <h3 className={styles.earlierTitle}>Earlier: Software Development</h3>
                <div className={styles.earlierGrid}>
                    <CompactItem
                        title="Full Stack Developer"
                        time="Jan 2023 - Aug 2023"
                        company="SnapOrder"
                        description="Sole developer working directly with the founder to set requirements; designed and built the website, APIs and databases from scratch."
                        img={snapOrder}
                    />
                    <CompactItem
                        title="Front-End Developer"
                        time="Jun 2022 - Dec 2022"
                        company="Name Dibs"
                        description="Designed and programmed the startup's website, working daily with the CEO and lead programmer on strategy, design and marketing."
                        img={nameDibs}
                    />
                    <CompactItem
                        title="QA & UI Design Intern"
                        time="May 2021 - Aug 2021"
                        company="Mod Tech Labs"
                        description="Tested the AI startup's mobile and web apps, designed interfaces and documented existing Python code."
                        img={modTechLab}
                    />
                </div>
            </div>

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
    description: string | string[];
    img?: string;
    imgBackground?: string;
    imgContain?: boolean;
}) {
    return (
        <div className={styles.experienceItem}>

            <div className={styles.experienceItemContent}>
                <h2>{title} | {company}</h2>
                <p className={styles.experienceItemTime}>{time}</p>
                {Array.isArray(description) ? (
                    <ul className={styles.experienceItemBullets}>
                        {description.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                        ))}
                    </ul>
                ) : (
                    <p>{description}</p>
                )}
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

function CompactItem({
    title,
    time,
    company,
    description,
    img,
}: {
    title: string;
    time: string;
    company: string;
    description: string;
    img: string;
}) {
    return (
        <div className={styles.compactItem}>
            <img className={styles.compactItemImage} src={img} alt={company} />
            <h4>{title}</h4>
            <p className={styles.compactItemMeta}>{company} · {time}</p>
            <p className={styles.compactItemDescription}>{description}</p>
        </div>
    )
}
