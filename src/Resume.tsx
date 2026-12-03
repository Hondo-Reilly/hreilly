import { Fragment, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import resume from './data/resume.json';
import styles from './css/Resume.module.css';

// Text like "[ADD: City, TX]" in resume.json renders as a marked blank
// on screen, so unfinished fields are easy to spot before printing.
function Text({ children }: { children: string }) {
  const parts = children.split(/(\[ADD:[^\]]*\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('[ADD:') ? (
          <span key={i} className={styles.placeholder}>
            {part.slice(5, -1).trim()}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function RoleHeader({ title, org, date }: { title: string; org: string; date: string }) {
  return (
    <div className={styles.roleHeader}>
      <span>
        <strong>{title}</strong>
        <span className={styles.org}> · {org}</span>
      </span>
      <span className={styles.date}>{date}</span>
    </div>
  );
}

export default function Resume() {
  const printRef = useRef<HTMLDivElement | null>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `${resume.name} Resume`,
    pageStyle: '@page { size: letter; margin: 0; }',
  });

  return (
    <div className={styles.container}>
      <button onClick={handlePrint}>Print</button>

      <div className={styles.page} ref={printRef}>
        <header className={styles.header}>
          <h1 className={styles.name}>{resume.name}</h1>
          <p className={styles.tagline}>{resume.tagline}</p>
          <p className={styles.contact}>
            {resume.contact.map((item, i) => (
              <Fragment key={item}>
                {i > 0 && <span className={styles.sep}>·</span>}
                <Text>{item}</Text>
              </Fragment>
            ))}
          </p>
        </header>

        <section>
          <h2 className={styles.sectionHeading}>{resume.summary.heading}</h2>
          <p className={styles.summary}>{resume.summary.text}</p>
        </section>

        <section>
          <h2 className={styles.sectionHeading}>{resume.education.heading}</h2>
          {resume.education.items.map((edu) => (
            <div key={edu.school} className={styles.item}>
              <div className={styles.roleHeader}>
                <span>
                  <strong>{edu.school}</strong>
                  <span className={styles.org}>, {edu.location}</span>
                </span>
                <span className={styles.date}>{edu.date}</span>
              </div>
              <p className={styles.details}>{edu.details}</p>
            </div>
          ))}
        </section>

        {resume.sections.map((section) => (
          <section key={section.heading}>
            <h2 className={styles.sectionHeading}>{section.heading}</h2>
            {section.items.map((item) => (
              <div key={`${item.title}-${item.org}`} className={styles.item}>
                <RoleHeader title={item.title} org={item.org} date={item.date} />
                <ul className={styles.bullets}>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>
                      <Text>{bullet}</Text>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}

        <section>
          <h2 className={styles.sectionHeading}>{resume.skills.heading}</h2>
          {resume.skills.groups.map((group) => (
            <p key={group.name} className={styles.skill}>
              <strong>{group.name}:</strong> {group.items}
            </p>
          ))}
        </section>
      </div>
    </div>
  );
}
