"use client";
import React from "react";
import { RangeSlider } from "@mantine/core";

export interface FilterBarProps {
  title: string;
  location: string;
  jobType: string;
  salaryRange: [number, number];
  onFilterChange: (args: { type: "title" | "location" | "jobType" | "salaryRange"; value: any }) => void;
}

export default function FilterBar({
  title,
  location,
  jobType,
  salaryRange,
  onFilterChange,
}: FilterBarProps) {
  const emit = React.useCallback(
    (args: { type: "title" | "location" | "jobType" | "salaryRange"; value: any }) => {
      if (typeof onFilterChange === "function") {
        onFilterChange(args);
      }
    },
    [onFilterChange]
  );

  return (
    <div className="filter-bar">
      <div className={`filter-item ${title ? "active" : ""}`}>
        <input
          type="text"
          placeholder="Search By Job Title, Role"
          value={title}
          onChange={e => emit({ type: "title", value: e.target.value })}
        />
      </div>
      <div className={`filter-item ${location ? "active" : ""}`}>
        <select
          value={location}
          onChange={e => emit({ type: "location", value: e.target.value })}
        >
          <option value="">Preferred Location</option>
          <option value="Remote">Remote</option>
          <option value="Onsite">Onsite</option>
          <option value="Hybrid">Hybrid</option>
        </select>
      </div>
      <div className={`filter-item ${jobType ? "active" : ""}`}>
        <select
          value={jobType}
          onChange={e => emit({ type: "jobType", value: e.target.value })}
        >
          <option value="">Job type</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
      </div>
      <div className="filter-item">
        <RangeSlider
          min={0}
          max={30}
          step={1}
          label="Salary Per Month"
          value={salaryRange}
          onChange={v => emit({ type: "salaryRange", value: v })}
          marks={[
            { value: 0, label: "0L" },
            { value: 30, label: "30L+" },
          ]}
        />
      </div>
    </div>
  );
}
