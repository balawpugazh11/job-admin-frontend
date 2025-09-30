import React from "react";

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
  const {
    company,
    title,
    experience,
    location,
    jobType,
    salary,
    timeAgo,
    description,
  } = props;

  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="job-card-logo" aria-hidden>{company?.[0] ?? '•'}</div>
        {timeAgo ? <div className="job-card-badge">{timeAgo}</div> : null}
      </div>

      <h3 className="job-card-title">{title || 'Untitled Role'}</h3>

      <div className="job-card-meta">
        <span title="Experience">👥 {experience || '—'}</span>
        <span title="Work mode">🏢 {location || '—'}</span>
        <span title="Salary">🧱 {salary || '—'}</span>
      </div>

      <ul className="job-card-list">
        {description?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <button type="button" className="apply-btn" suppressHydrationWarning>
        Apply Now
      </button>
    </div>
  );
}


