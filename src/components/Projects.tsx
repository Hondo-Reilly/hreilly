import styles from '../css/Projects.module.css';
import ImageGrid from './ImageGrid';

import standardCad from '../assets/standardCad.png';
import standardSuspension from '../assets/standardSuspension.png';
import standardReal from '../assets/standardReal.jpeg';
import quizAppQuestion from '../assets/quizAppQuestion.png';
import quizAppLibrary from '../assets/quizAppLibrary.png';
import quizAppReview from '../assets/quizAppReview.png';

export default function Projects() {
    return (
        <div className={styles.projects}>
            <div id="projects" className={styles.autoScrollPoint}></div>
            <h1 className={styles.sectionTitle}>Projects</h1>

            <Project
                title="QuizApp"
                description="Built a desktop and web app on the idea that learning happens best by applying skills through real practice. Users create exam-style quizzes with a custom Claude skill, take them in the app, then export their attempts back to Claude or ChatGPT to get feedback and tailor their next round of practice. Built with Electron, React, TypeScript, and Tailwind CSS."
                images={[quizAppQuestion, quizAppLibrary, quizAppReview]}
                links={[
                    { label: 'Try it on the web', href: 'https://hondo-reilly.github.io/QuizApp/' },
                    { label: 'GitHub', href: 'https://github.com/Hondo-Reilly/QuizApp' },
                ]}
            />

            <Project
                title="Standard Robot"
                description="Worked on a multidisciplinary student team to design, manufacture, and assemble a Standard-class competition robot for the RoboMaster program. Led the suspension system design and collaborated with electrical and software teammates. Delivered an operational robot that competed at RoboMaster events in the United States and China."
                images={[standardReal, standardCad, standardSuspension]}
            />
        </div>
    )
}

function Project({
    title,
    description,
    images,
    links = [],
    appliedSkills = [],
}: {
    title: string;
    description: string;
    images: string[];
    links?: {
        label: string;
        href: string;
    }[];
    appliedSkills?: {
        skillName: string;
        color: string;
    }[];
}) {
    return (
        <div className={styles.project}>
            <h2>{title}</h2>
            <p>{description}</p>
            {links.length > 0 && (
                <div className={styles.links}>
                    {links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                    ))}
                </div>
            )}
            <ImageGrid images={images} />
        </div>
    )
}

function AppliedSkill({
    skillName,
    color
}: {
    skillName: string;
    color: string;
}) {
    return (
        <div className={styles.appliedSkill} style={{ backgroundColor: color }}>{skillName}</div>
    )
}