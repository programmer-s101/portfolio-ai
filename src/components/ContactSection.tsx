"use client";

import React, { useState } from 'react';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className={styles.contactContainer} id="contact">
        <div className={styles.contentWrapper}>
          <h2 className={styles.title}>Initialize Link</h2>
          <p className={styles.subtitle}>
            Ready to deploy your next generation AI platform or scale an ambitious full-stack game ecosystem? 
            My digital terminal is currently accepting new connections.
          </p>

          <div className={styles.links}>
            <a href="https://github.com/programmer-s101" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
              GitHub
            </a>
            <a href="https://linkedin.com/in/mohdsufeyan" target="_blank" rel="noopener noreferrer" className={styles.linkItem}>
              LinkedIn
            </a>
            <a href="mailto:contact@mohdsufeyan.com" className={styles.linkItem}>
              Email
            </a>
          </div>

          <button className={styles.contactBtn} onClick={() => setIsModalOpen(true)}>
            Access Form Terminal
          </button>
        </div>
      </section>

      {/* Form Filling Modal Overlay */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={() => setIsModalOpen(false)}>&times;</button>
            <h3 className={styles.modalTitle}>Transmission</h3>
            
            <form onSubmit={(e) => { 
                e.preventDefault(); 
                alert("Message queued. For immediate contact, please utilize direct Email."); 
                setIsModalOpen(false); 
              }}>
              <div className={styles.formGroup}>
                <label>Identifier (Name)</label>
                <input type="text" className={styles.formInput} placeholder="Company / Name" required />
              </div>
              <div className={styles.formGroup}>
                <label>Return Address (Email)</label>
                <input type="email" className={styles.formInput} placeholder="link@domain.com" required />
              </div>
              <div className={styles.formGroup}>
                <label>Payload (Message)</label>
                <textarea className={styles.formTextarea} placeholder="Detail the technical specifications of your project..." required></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>Transmit Sequence</button>
            </form>
            
          </div>
        </div>
      )}
    </>
  );
}
