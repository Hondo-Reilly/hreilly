import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import styles from './css/ProjectPage.module.css';
import Nav from './components/Nav';
import { findProject } from './data/projects';

export default function ProjectPage() {
    const { slug } = useParams();
    const project = findProject(slug);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (project) document.title = `${project.title} | Hondo Reilly`;
        return () => { document.title = 'HondoReilly'; };
    }, [project]);

    if (!project || !project.details) {
        return <Navigate to="/#projects" replace />;
    }

    const { details } = project;
    const links = project.links ?? [];

    return (
        <div className={styles.page}>
            <Nav />
            <article className={styles.article}>
                <Link to="/#projects" className={styles.back}>← All projects</Link>

                <header className={styles.header}>
                    <h1>{project.title}</h1>
                    {project.meta && <p className={styles.meta}>{project.meta}</p>}
                    <p className={styles.lead}>{project.summary}</p>
                    {links.length > 0 && (
                        <div className={styles.links}>
                            {links.map((link) => (
                                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                            ))}
                        </div>
                    )}
                </header>

                <img className={styles.hero} src={project.images[0]} alt={project.title} />

                {details.facts && details.facts.length > 0 && (
                    <dl className={styles.facts}>
                        {details.facts.map((fact) => (
                            <div key={fact.label} className={styles.fact}>
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                {details.sections.map((section) => (
                    <section key={section.heading} className={styles.section}>
                        <h2>{section.heading}</h2>
                        {section.paragraphs?.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                        {section.bullets && (
                            <ul>
                                {section.bullets.map((bullet, index) => (
                                    <li key={index}>{bullet}</li>
                                ))}
                            </ul>
                        )}
                        {section.figures?.map((figure) => (
                            <figure key={figure.src} className={styles.figure}>
                                <img src={figure.src} alt={figure.caption} />
                                <figcaption>{figure.caption}</figcaption>
                            </figure>
                        ))}
                    </section>
                ))}

                <Link to="/#projects" className={styles.back}>← All projects</Link>
            </article>
        </div>
    );
}
