import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import resume from './data/resume.json';
import styles from './css/Resume.module.css';

function ExperienceItem({ title, date, company, description }: {
  title: string;
  date: string;
  company: string;
  description: string;
}) {
  return (
    <div className={styles.experienceItem}>
      <div className={styles.experienceItemHeader}>
        <h3>{title} | {company}</h3>
        <p className={styles.date}>{date}</p>
      </div>
      <p className={styles.description}>{description}</p>
    </div>
  );
}

export default function Resume() {
  const printRef = useRef<HTMLDivElement | null>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${resume.name} Resume ${new Date().toLocaleDateString(undefined, { month: '2-digit', day: '2-digit', year: '2-digit' })}`,
  });

  return (
    <div className={styles.resumeContainer}>
      <button onClick={handlePrint}>Print</button>

      <div className={styles.resume} ref={printRef}>
        <div className={styles.header}>
          <div className={styles.titleBlock}>
            <h1 className={styles.name}>{resume.name}</h1>
            <h2 className={styles.title}>{resume.title}</h2>
          </div>

          <div className={styles.contact}>
            <div className={styles.email}>{resume.contact.email}</div>
            <div className={styles.phone}>{resume.contact.phone}</div>
            <div className={styles.website}>{resume.contact.website}</div>
          </div>
        </div>

        <div className={styles.summary}>
          <h2>{resume.summary.heading}</h2>
          <ul>
            {resume.summary.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.mainContent}>
          <div className={styles.leftColumn}>
            <h2>{resume.education.heading}</h2>

            {resume.education.items.map((school) => (
              <div className={styles.school} key={school.name}>
                <h3>{school.name}</h3>
                {school.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            ))}

            <h2 style={{ marginTop: '1rem' }}>
              {resume.skills.heading}
            </h2>

            {resume.skills.groups.map((group, index) => (
              <div key={group.name}>
                <h3 style={index > 0 ? { marginTop: '0.5rem' } : undefined}>{group.name}</h3>
                <p>{group.items}</p>
              </div>
            ))}
          </div>

          <div className={styles.rightColumn}>
            <h2>{resume.experience.heading}</h2>

            {resume.experience.items.map((item) => (
              <ExperienceItem
                key={`${item.title}-${item.company}`}
                title={item.title}
                date={item.date}
                company={item.company}
                description={item.description}
              />
            ))}

            <h2 style={{ marginTop: '1rem' }}>{resume.activities.heading}</h2>

            {resume.activities.items.map((item) => (
              <ExperienceItem
                key={`${item.title}-${item.company}`}
                title={item.title}
                date={item.date}
                company={item.company}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
