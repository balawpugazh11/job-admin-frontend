import React from "react";
import styles from "../styles/JobCard.module.css";
import { IconUser, IconMapPin, IconCash, IconBriefcase } from '@tabler/icons-react';

export interface JobCardProps {
  company?: string;
  title?: string;
  experience?: string;
  location?: string;
  jobType?: string;
  salary?: string | number;
  timeAgo?: string;
  description?: string[];
}

export default function JobCard(props: JobCardProps) {
  const { company, title, experience, location, jobType, salary, timeAgo, description } = props;
  return (
    <div className={styles["job-card"]}>
      <div className={styles["job-card-header"]}>
        <div className={styles["job-card-logo"]} aria-hidden>
          
          {company ? company[0].toUpperCase() : "?"}
        </div>
        {timeAgo && (
          <div className={styles["job-card-badge"]}>{timeAgo}</div>
        )}
      </div>
      <h3 className={styles["job-card-title"]}>{title || "Untitled Role"}</h3>
      <div className={styles["job-card-meta"]}>
        <span className={styles.icon}><IconUser size={15} /></span>{experience}
        <span className={styles.icon}><IconMapPin size={15} /></span>{location}
        <span className={styles.icon}><IconCash size={15} /></span>{salary}
      </div>
      {description && description.length > 0 && (
        <ul className={styles["job-card-list"]}>
          {description.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
      <button type="button" className={styles["apply-btn"]} suppressHydrationWarning>
        Apply Now
      </button>
    </div>
  );
}
