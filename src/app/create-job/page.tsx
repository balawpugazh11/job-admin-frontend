"use client";
import React from "react";
import {
  Container,
  Card,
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
import { RangeSlider } from "@mantine/core";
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
  requirements: string;
  responsibilities: string;
  deadline: Date | null;
}

export default function CreateJobPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<CreateJobFormValues>({
    defaultValues: {
      title: "",
      company: "",
      location: "",
      jobType: "",
      salaryMin: 0,
      salaryMax: 0,
      description: "",
      requirements: "",
      responsibilities: "",
      deadline: null,
    },
  });

  const onSubmit = async (values: CreateJobFormValues) => {
    try {
      const response = await fetch("http://localhost:4000/job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (response.ok) {
        alert("Job created successfully!");
        reset();
      } else {
        alert("Failed to create job.");
      }
    } catch (error) {
      alert("Network error. Try again.");
    }
  };

  return (
    <Container
      size={848}
      px={0}
      style={{
        marginTop: 117,
        marginBottom: 48,
        display: "flex",
        justifyContent: "center",
        minHeight: "90vh",
      }}
    >
      <Card
        shadow="md"
        style={{
          width: 848,
          height: 779,
          borderRadius: 16,
          backgroundColor: "#fff",
          padding: 40,
          boxShadow: "0 6px 24px 0 rgba(102, 126, 234, 0.09)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
        }}
      >
        <form onSubmit={handleSubmit(onSubmit)} style={{ height: "100%" }}>
          <Stack gap="md" style={{ height: "100%" }}>
            <Title
              order={2}
              style={{ marginBottom: 12, fontWeight: 700, textAlign: "center" }}
            >
              Create Job Opening
            </Title>
            <SimpleGrid
              cols={{ base: 1, md: 2 }}
              spacing={{ base: 16, md: 24 }}
            >
              <TextInput
                label="Job Title"
                placeholder="Enter Job Title"
                {...register("title", { required: true })}
                error={errors.title ? "Job Title required" : undefined}
                styles={{
                  input: { borderRadius: 10, minHeight: 50, fontSize: 18 },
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
                  input: { borderRadius: 10, minHeight: 50, fontSize: 18 },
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
                      input: { borderRadius: 10, minHeight: 50, fontSize: 18 },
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
                      input: { borderRadius: 10, minHeight: 50, fontSize: 18 },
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
                          borderRadius: 10,
                          minHeight: 58,
                          height: 58,
                          width: 183,
                          minWidth: 183,
                          fontSize: 18,
                          borderWidth: 1,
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
                          borderRadius: 10,
                          minHeight: 58,
                          height: 58,
                          width: 183,
                          minWidth: 183,
                          fontSize: 18,
                          borderWidth: 1,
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
                      input: { borderRadius: 10, minHeight: 50, fontSize: 18 },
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
                margin: "0 auto",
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
                error={
                  errors.description ? "Job Description required" : undefined
                }
                styles={{
                  input: {
                    borderRadius: 10,
                    fontSize: 18,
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

            {/* Requirements */}
            <Textarea
              label="Requirements"
              placeholder="List key requirements"
              minRows={3}
              {...register("requirements")}
            />

            {/* Responsibilities */}
            <Textarea
              label="Responsibilities"
              placeholder="List the responsibilities"
              minRows={3}
              {...register("responsibilities")}
            />

            <Group justify="space-between" mt={36} style={{ gap: 16 }}>
              <Button
                size="lg"
                radius={10}
                variant="default"
                style={{
                  border: "2px solid #222",
                  fontWeight: 600,
                  width: 170,
                  fontSize: 18,
                  background: "#fff",
                  color: "#222",
                  borderRadius: 10,
                }}
                type="button"
              >
                Save Draft <span style={{ fontSize: 18, marginLeft: 8 }}>▼</span>
              </Button>
              <Button
                size="lg"
                radius={10}
                type="submit"
                style={{
                  width: 170,
                  fontSize: 18,
                  fontWeight: 600,
                  background:
                    "linear-gradient(90deg, #0098FF 0%, #3A73F7 100%)",
                  color: "#fff",
                  borderRadius: 10,
                  marginLeft: 16,
                }}
              >
                Publish <span style={{ fontSize: 22, marginLeft: 8 }}>»</span>
              </Button>
            </Group>
          </Stack>
        </form>
      </Card>
    </Container>
  );
}


