import React from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';
import avatarImg from '../../public/avatar.png';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      {/* Background Video loop */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className={styles.videoBackground}
      >
        <source src="/bg-loop.mp4" type="video/mp4" />
      </video>
      <div className={styles.overlay}></div>

      {/* Main Content Layer */}
      <div className={styles.contentWrapper}>
        
        {/* Left Side: Editorial Text */}
        <div className={`${styles.textSection} glass-panel`}>
          <h1 className={styles.intro}>HEY!</h1>
          <p className={styles.description}>
            You&apos;ve arrived at the digital portfolio of <span className={styles.highlight}>MOHD SUFEYAN</span> — a <br />
            <span className={styles.titleHighlight}>Full Stack AI Engineer</span>. 
            <br /><br />
            Bridging the gap between intelligent engineering and premium digital experiences. Feel free to explore my work, projects, and neural experiments below.
          </p>
        </div>

        {/* Right Side: Avatar Focus */}
        <div className={styles.avatarSection}>
          <Image 
            src={avatarImg}
            alt="Mohd Sufeyan - Avatar"
            width={600}
            height={700}
            priority
            className={styles.avatarImage}
          />
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <a href="#work" className={styles.scrollIndicator}>
        <span className={styles.scrollText}>Intelligence Deployed</span>
        <div className={styles.scrollLine}></div>
      </a>
    </section>
  );
}
