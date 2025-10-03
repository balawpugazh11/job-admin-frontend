import React from "react";
import JobCard, { JobCardProps } from "./JobCard";
import styles from "./JobList.module.css"; // Add CSS module for grid if not using global

interface JobListProps {
  jobs: JobCardProps[];
}

const JobList: React.FC<JobListProps> = ({ jobs }) => (
  <div className={styles["jobs-grid"]}>
    {jobs.map((job, i) => (
      <JobCard key={i} {...job} />
    ))}
  </div>
);

export default JobList;
