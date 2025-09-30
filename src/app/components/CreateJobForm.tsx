"use client";
import React from "react";
import {
  TextInput,
  Select,
  Textarea,
  Button,
  Group,
  Stack,
  Title,
  NumberInput,
  SimpleGrid,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { useForm, Controller } from "react-hook-form";

interface CreateJobFormValues {
  title: string;
  company: string;
  location: string;
  jobType: string;
  salaryMin: number;
  salaryMax: number;
  description: string;
  deadline: Date | null;
}

export default function CreateJobForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
    getValues,
  } = useForm<CreateJobFormValues>({
    defaultValues: {
      title: "",
      company: "",
      location: "",
      jobType: "",
      salaryMin: 0,
      salaryMax: 0,
      description: "",
      deadline: null,
    },
  });

  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem("draftJob");
      if (raw) {
        const draft = JSON.parse(raw) as Partial<CreateJobFormValues>;
        reset({
          title: draft.title ?? "",
          company: draft.company ?? "",
          location: draft.location ?? "",
          jobType: draft.jobType ?? "",
          salaryMin: draft.salaryMin ?? 0,
          salaryMax: draft.salaryMax ?? 0,
          description: draft.description ?? "",
          deadline: draft.deadline ? new Date(draft.deadline) : null,
        });
      }
    } catch {}
  }, [reset]);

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
    } catch (error) {
      alert("Network error. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ height: "100%" }}>
      <Stack gap="md" style={{ height: "100%" }}>
        <Title
          order={2}
          style={{ marginBottom: 12, fontWeight: 700, textAlign: "center" }}
        >
          Create Job Opening
        </Title>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: 20, md: 24 }}>
          <TextInput
            label="Job Title"
            placeholder="Enter Job Title"
            {...register("title", { required: true })}
            error={errors.title ? "Job Title required" : undefined}
            styles={{
              input: {
                borderRadius: 12,
                minHeight: 50,
                fontSize: 16,
                borderColor: "#E6E6E6",
                boxShadow: "inset 0 1px 0 rgba(0,0,0,0.02)",
                background: "#fff",
              },
              label: { fontWeight: 500, marginBottom: 6, fontSize: 18 },
            }}
            required
          />
          <TextInput
            label="Company Name"
            placeholder="Amazon, Microsoft, Swiggy"
            {...register("company", { required: true })}
            error={errors.company ? "Company Name required" : undefined}
            styles={{
              input: {
                borderRadius: 12,
                minHeight: 50,
                fontSize: 16,
                borderColor: "#E6E6E6",
                boxShadow: "inset 0 1px 0 rgba(0,0,0,0.02)",
                background: "#fff",
              },
              label: { fontWeight: 500, marginBottom: 6, fontSize: 18 },
            }}
            required
          />

          <Controller
            name="location"
            control={control}
            rules={{ required: "Location required" }}
            render={({ field }) => (
              <Select
                label="Location"
                placeholder="Choose Preferred Location"
                data={[
                  { value: "Remote", label: "Remote" },
                  { value: "Onsite", label: "Onsite" },
                  { value: "Hybrid", label: "Hybrid" },
                ]}
                withAsterisk
                {...field}
                error={errors.location?.message}
                styles={{
                  input: {
                    borderRadius: 12,
                    minHeight: 50,
                    fontSize: 16,
                    borderColor: "#E6E6E6",
                    boxShadow: "inset 0 1px 0 rgba(0,0,0,0.02)",
                    background: "#fff",
                  },
                  label: { fontWeight: 500, marginBottom: 6, fontSize: 18 },
                }}
                required
              />
            )}
          />

          <Controller
            name="jobType"
            control={control}
            rules={{ required: "Job Type is required" }}
            render={({ field }) => (
              <Select
                label="Job Type"
                placeholder="FullTime"
                data={[
                  { value: "FullTime", label: "FullTime" },
                  { value: "PartTime", label: "PartTime" },
                  { value: "Contract", label: "Contract" },
                  { value: "Internship", label: "Internship" },
                ]}
                withAsterisk
                {...field}
                error={errors.jobType?.message}
                styles={{
                  input: {
                    borderRadius: 12,
                    minHeight: 50,
                    fontSize: 16,
                    borderColor: "#E6E6E6",
                    boxShadow: "inset 0 1px 0 rgba(0,0,0,0.02)",
                    background: "#fff",
                  },
                  label: { fontWeight: 500, marginBottom: 6, fontSize: 18 },
                }}
                required
              />
            )}
          />

          <div style={{ display: "flex", gap: 16, alignItems: "flex-end" }}>
            <Controller
              name="salaryMin"
              control={control}
              rules={{ required: "Min salary is required", min: 0 }}
              render={({ field }) => (
                <NumberInput
                  {...field}
                  label="Salary Range"
                  placeholder="₹0"
                  prefix="₹"
                  error={errors.salaryMin?.message}
                  styles={{
                    input: {
                      borderRadius: 12,
                      minHeight: 58,
                      height: 58,
                      width: 183,
                      minWidth: 183,
                      fontSize: 16,
                      borderWidth: 1,
                      borderColor: "#E6E6E6",
                      opacity: 1,
                    },
                    label: {
                      fontWeight: 500,
                      marginBottom: 6,
                      fontSize: 18,
                    },
                  }}
                  required
                />
              )}
            />

            <Controller
              name="salaryMax"
              control={control}
              rules={{ required: "Max salary is required", min: 0 }}
              render={({ field }) => (
                <NumberInput
                  {...field}
                  label="\u00A0"
                  placeholder="₹12,00,000"
                  prefix="₹"
                  error={errors.salaryMax?.message}
                  styles={{
                    input: {
                      borderRadius: 12,
                      minHeight: 58,
                      height: 58,
                      width: 183,
                      minWidth: 183,
                      fontSize: 16,
                      borderWidth: 1,
                      borderColor: "#E6E6E6",
                      opacity: 1,
                    },
                    label: {
                      fontWeight: 500,
                      marginBottom: 6,
                      fontSize: 18,
                    },
                  }}
                  required
                />
              )}
            />
          </div>

          <Controller
            name="deadline"
            control={control}
            rules={{ required: "Deadline required" }}
            render={({ field }) => (
              <DateInput
                {...field}
                label="Application Deadline"
                placeholder="Select Date"
                styles={{
                  input: {
                    borderRadius: 12,
                    minHeight: 50,
                    fontSize: 16,
                    borderColor: "#E6E6E6",
                    background: "#fff",
                  },
                  label: { fontWeight: 500, marginBottom: 6, fontSize: 18 },
                }}
                error={errors.deadline?.message}
                required
              />
            )}
          />
        </SimpleGrid>

        <div
          style={{
            width: 768,
            height: 202,
            borderRadius: 10,
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: "#e0e0e0",
            opacity: 1,
            margin: "16px auto 0",
            background: "#fafbfc",
            padding: 24,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            fontFamily: "Satoshi, sans-serif",
          }}
        >
          <Textarea
            label="Job Description"
            placeholder="Please share a description to let the candidate know more about the job role"
            minRows={4}
            {...register("description", { required: true })}
            error={errors.description ? "Job Description required" : undefined}
            styles={{
              input: {
                borderRadius: 12,
                fontSize: 16,
                minHeight: 90,
                background: "#fff",
                borderWidth: 0,
                fontFamily: "Satoshi, sans-serif",
              },
              label: {
                fontWeight: 500,
                marginBottom: 6,
                fontSize: 18,
                fontFamily: "Satoshi, sans-serif",
              },
            }}
            required
          />
        </div>

        {/* Responsibilities removed as requested */}

        <Group justify="space-between" mt={36} style={{ gap: 16, position: "sticky", bottom: 0, background: "#fff", paddingTop: 8, paddingBottom: 8 }}>
          <Button
            size="lg"
            radius={10}
            variant="default"
            style={{
              border: "2px solid #D9D9D9",
              fontWeight: 600,
              width: 170,
              fontSize: 16,
              background: "#fff",
              color: "#222",
              borderRadius: 12,
              height: 48,
            }}
            type="button"
            onClick={() => {
              const draft = getValues();
              try {
                localStorage.setItem("draftJob", JSON.stringify(draft));
                alert("Draft saved locally.");
              } catch {
                alert("Could not save draft.");
              }
            }}
          >
            Save Draft <span style={{ fontSize: 18, marginLeft: 8 }}>▼</span>
          </Button>
          <Button
            size="lg"
            radius={10}
            type="submit"
            style={{
              width: 170,
              fontSize: 16,
              fontWeight: 600,
              background: "linear-gradient(90deg, #0098FF 0%, #3A73F7 100%)",
              color: "#fff",
              borderRadius: 12,
              marginLeft: 16,
              height: 48,
            }}
            disabled={submitting}
          >
            {submitting ? "Publishing..." : "Publish"} <span style={{ fontSize: 22, marginLeft: 8 }}>»</span>
          </Button>
        </Group>
      </Stack>
    </form>
  );
}


