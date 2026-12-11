import { Link } from 'react-router-dom';
import styles from '../css/Projects.module.css';
import ImageGrid from './ImageGrid';
import { projects, type Project } from '../data/projects';

export default function Projects() {
    return (
        <div className={styles.projects}>
            <div id="projects" className={styles.autoScrollPoint}></div>
            <h1 className={styles.sectionTitle}>Projects</h1>

            {projects.map((project) => (
                <ProjectSummary key={project.slug} project={project} />
            ))}
        </div>
    )
}

function ProjectSummary({ project }: { project: Project }) {
    const links = project.links ?? [];
    const detailPath = `/projects/${project.slug}`;

    return (
        <div className={styles.project}>
            <h2>
                {project.details ? <Link to={detailPath}>{project.title}</Link> : project.title}
            </h2>
            <p>{project.summary}</p>
            {(project.details || links.length > 0) && (
                <div className={styles.links}>
                    {project.details && (
                        <Link to={detailPath}>Read the full write-up</Link>
                    )}
                    {links.map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                    ))}
                </div>
            )}
            {project.details ? (
                <Link to={detailPath} className={styles.imageLink} aria-label={`${project.title}: read the full write-up`}>
                    <ImageGrid images={project.images} alt={project.title} />
                </Link>
            ) : (
                <ImageGrid images={project.images} alt={project.title} />
            )}
        </div>
    )
}
