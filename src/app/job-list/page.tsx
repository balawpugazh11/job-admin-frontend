"use client";
import React, { useEffect, useState } from "react";
import {
  Container,
  Card,
  Title,
  Group,
  Stack,
  Text,
  Divider,
  Loader,
  Center
} from "@mantine/core";

interface JobItem {
  id?: string | number;
  title?: string;
  company?: string;
  location?: string;
  jobType?: string;
  salaryMin?: number;
  salaryMax?: number;
  deadline?: string | null;
  description?: string;
  requirements?: string;
  responsibilities?: string;
}

export default function JobListPage() {
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/job")
      .then((res) => res.json())
      .then((data: JobItem[]) => {
        setJobs(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setJobs([]);
      });
  }, []);

  if (loading) {
    return (
      <Center h="70vh">
        <Loader size="lg" />
      </Center>
    );
  }

  return (
    <Container size={848} style={{ marginTop: 64 }}>
      <Title order={2} style={{ textAlign: "center", marginBottom: 24 }}>
        Job Listings
      </Title>
      <Stack gap="lg">
        {(!jobs || jobs.length === 0) ? (
          <Text c="dimmed" style={{ textAlign: "center" }}>
            No jobs found. Please add a job!
          </Text>
        ) : (
          jobs.map((job) => (
            <Card key={job.id || Math.random()} shadow="md" padding={24} radius={12}>
              <Group justify="space-between">
                <Text fw={700} size="lg">
                  {job.title || "No Title"}
                </Text>
                <Text c="indigo" fw={500}>
                  {job.company || "No Company"}
                </Text>
              </Group>
              <Divider my={8} />
              <Text mb={6}>Location: <b>{job.location || "NA"}</b></Text>
              <Text mb={6}>Type: <b>{job.jobType || "NA"}</b></Text>
              <Text mb={6}>
                Salary: <b>₹{job.salaryMin ?? "NA"}</b> - <b>₹{job.salaryMax ?? "NA"}</b>
              </Text>
              <Text mb={6}>Deadline: <b>{job.deadline || "NA"}</b></Text>
              <Text c="dimmed" mt={10}>
                {job.description || "No Description"}
              </Text>
            </Card>
          ))
        )}
      </Stack>
    </Container>
  );
}


