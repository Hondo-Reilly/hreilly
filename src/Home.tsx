import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './css/App.module.css';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function Home() {
    const location = useLocation();

    // Scroll to the section named in the URL hash, including when arriving
    // from another page such as a project write-up.
    useEffect(() => {
      const id = location.hash.slice(1);
      if (!id) return;
      document.getElementById(id)?.scrollIntoView();
    }, [location.hash, location.key]);

    return (
      <div className={styles.app}>
        <Nav />
        <Hero />
        <Experience />
        <Projects />
        <Contact />
      </div>
    )
}
