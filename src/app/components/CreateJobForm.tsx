"use client";

import React from "react";
import styles from "../styles/CreateJobForm.module.css"
import { useForm } from "react-hook-form";

interface CreateJobFormValues {
  title: string;
  company: string;
  location: string;
  jobType: string;
  salaryMin: number;
  salaryMax: number;
  description: string;
  deadline: string;
}

const jobTypes = [
  { label: "FullTime", value: "FullTime" },
  { label: "PartTime", value: "PartTime" },
  { label: "Intern", value: "Intern" },
  { label: "Contract", value: "Contract" }
];

export default function CreateJobForm() {
  const { register, handleSubmit, reset, getValues } = useForm<CreateJobFormValues>({
    defaultValues: {
      title: "",
      company: "",
      location: "",
      jobType: "",
      salaryMin: 0,
      salaryMax: 0,
      description: "",
      deadline: "",
    },
  });

  const [submitting, setSubmitting] = React.useState(false);

  const onSubmit = async (values: CreateJobFormValues) => {
    setSubmitting(true);
    try {
      const response = await fetch("http://localhost:4000/job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        alert("Job created successfully!");
        reset();
        localStorage.removeItem("draftJob");
      } else {
        alert("Failed to create job.");
      }
    } catch {
      alert("Network error. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem("draftJob", JSON.stringify(getValues()));
      alert("Draft saved locally.");
    } catch {
      alert("Could not save draft.");
    }
  };

  return (
    <div className={styles.formOverlay}>
      <form className={styles.createJobForm} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.title}>Create Job Opening</div>
        <div className={styles.formGrid}>
          <div>
            <label className={styles.label}>Job Title</label>
            <input className={styles.input} {...register("title", { required: true })} placeholder="Job Title" />
          </div>
          <div>
            <label className={styles.label}>Company Name</label>
            <input className={styles.input} {...register("company", { required: true })} placeholder="Amazon, Microsoft, Swiggy"/>
          </div>
          <div>
            <label className={styles.label}>Location</label>
            <input className={styles.input} {...register("location", { required: true })} placeholder="Choose Preferred Location"/>
          </div>
          <div>
            <label className={styles.label}>Job Type</label>
            <select className={styles.select} {...register("jobType", { required: true })}>
              <option value="">Select</option>
              {jobTypes.map((jt) => (
                <option key={jt.value} value={jt.value}>{jt.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={styles.label}>Salary Range</label>
            <input type="number" className={styles.input} {...register("salaryMin", { min:0 })} placeholder="₹ 0" />
            <input type="number" className={styles.input} {...register("salaryMax", { min:0 })} placeholder="₹ 12,00,000" style={{ marginTop: 8 }} />
          </div>
          <div>
            <label className={styles.label}>Application Deadline</label>
            <input type="date" className={styles.input} {...register("deadline")} />
          </div>
          <div style={{ gridColumn: "1/3" }}>
            <label className={styles.label}>Job Description</label>
            <textarea
              className={styles.textarea}
              {...register("description", { required: true })}
              placeholder="Please share a description to let the candidate know more about the job role"
            />
          </div>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.saveBtn} onClick={handleSaveDraft}>
            Save Draft ▼
          </button>
          <button type="submit" className={styles.publishBtn} disabled={submitting}>
            {submitting ? "Publishing..." : "Publish »"}
          </button>
        </div>
      </form>
    </div>
  );
}
