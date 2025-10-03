"use client";
import Navbar from "./components/Navbar";
import JobCard, { JobCardProps } from "./components/JobCard";
import FilterBar, { FilterBarProps } from "./components/FilterBar";
import CreateJobForm from "./components/CreateJobForm";
import React, { useState } from "react";

type FilterType = 'title' | 'location' | 'jobType' | 'salaryRange';
type Filters = {
  title: string;
  location: string;
  jobType: string;
  salaryRange: [number, number];
};

export default function HomePage() {
  const [showCreateJob, setShowCreateJob] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    title: "",
    location: "",
    jobType: "",
    salaryRange: [0, 100],
  });

  const [jobs, setJobs] = useState<JobCardProps[]>([
    {
      company: "Amazon",
      title: "Full Stack Developer",
      experience: "1-3 yr Exp",
      location: "Onsite",
      jobType: "Full-time",
      salary: "12LPA",
      timeAgo: "24h Ago",
      description: [
        "A user-friendly interface lets you browse stunning photos and videos",
        "Filter destinations based on interests and travel style, and create personalized",
      ],
    },
    {
      company: "Tesla",
      title: "Node Js Developer",
      experience: "1-3 yr Exp",
      location: "Onsite",
      jobType: "Full-time",
      salary: "12LPA",
      timeAgo: "24h Ago",
      description: [
        "A user-friendly interface lets you browse stunning photos and videos",
        "Filter destinations based on interests and travel style, and create personalized",
      ],
    },
    {
      company: "Swiggy",
      title: "UX/UI Designer",
      experience: "1-3 yr Exp",
      location: "Onsite",
      jobType: "Full-time",
      salary: "12LPA",
      timeAgo: "24h Ago",
      description: [
        "A user-friendly interface lets you browse stunning photos and videos",
        "Filter destinations based on interests and travel style, and create personalized",
      ],
    },
        {
      company: "Swiggy",
      title: "UX/UI Designer",
      experience: "1-3 yr Exp",
      location: "Onsite",
      jobType: "Full-time",
      salary: "12LPA",
      timeAgo: "24h Ago",
      description: [
        "A user-friendly interface lets you browse stunning photos and videos",
        "Filter destinations based on interests and travel style, and create personalized",
      ],
    },

  ]);

  const handleFilterChange = ({ type, value }: { type: FilterType; value: any }) => {
    setFilters((prev) => ({
      ...prev,
      [type]: value as any,
    }));
  };

  const filteredJobs = jobs.filter((job) => {
    const titleMatch = !filters.title || (job.title ?? "").toLowerCase().includes(filters.title.toLowerCase());
    const locationMatch = !filters.location || (job.location ?? "").toLowerCase() === filters.location.toLowerCase();
    const jobTypeMatch = !filters.jobType || (job.jobType ?? "") === filters.jobType;
    const salaryMin = typeof job.salary === 'number' ? job.salary : 0;
    const salaryMatch = salaryMin >= (filters.salaryRange?.[0] ?? 0);
    return titleMatch && locationMatch && jobTypeMatch && salaryMatch;
  });

  return (
    <div suppressHydrationWarning>
      <Navbar onCreateJobClick={() => setShowCreateJob(true)} />
      <div className="main-container">
        <FilterBar
          title={filters.title}
          location={filters.location}
          jobType={filters.jobType}
          salaryRange={filters.salaryRange}
          onFilterChange={handleFilterChange as any}
        />
        <div className="jobs-grid">
          {filteredJobs.length === 0 ? (
            <p
              style={{
                color: "#666",
                fontFamily: "inherit",
                gridColumn: "1 / -1",
                textAlign: "center",
                margin: "36px 0",
                fontSize: "17px",
              }}
            >
              No jobs found for selected filters.
            </p>
          ) : (
            filteredJobs.map((job, idx) => (
              <div className="job-card" key={idx}>
                <JobCard {...job} />
              </div>
            ))
          )}
        </div>
      </div>

      {showCreateJob && (
        <div className="overlay">
          <div className="overlay-content">
            <button
              type="button"
              className="overlay-close"
              onClick={() => setShowCreateJob(false)}
              aria-label="Close"
            >
              ×
            </button>
            <div className="overlay-frame" style={{ padding: 24, overflow: "auto" }}>
              <CreateJobForm />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


