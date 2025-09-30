"use client";
import React, { useState } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  Text, 
  Group, 
  Badge, 
  Button, 
  Stack, 
  Box,
  Title,
  SimpleGrid,
  Progress,
  RingProgress,
  Center,
  ThemeIcon
} from '@mantine/core';
import { 
  IconUsers, 
  IconBriefcase, 
  IconTrendingUp, 
  IconClock,
  IconEye,
  IconEdit,
  IconTrash,
  IconFilter,
  IconSearch,
  IconPlus
} from '@tabler/icons-react';
import { theme } from '../styles/theme';
import JobCard from './JobCard';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const statsData = [
    {
      title: 'Total Jobs',
      value: '1,234',
      change: '+12%',
      icon: IconBriefcase,
      color: theme.colors.brand[0]
    },
    {
      title: 'Active Applications',
      value: '856',
      change: '+8%',
      icon: IconUsers,
      color: theme.colors.brand[1]
    },
    {
      title: 'Hired This Month',
      value: '42',
      change: '+23%',
      icon: IconTrendingUp,
      color: theme.colors.brand[2]
    },
    {
      title: 'Pending Reviews',
      value: '128',
      change: '-5%',
      icon: IconClock,
      color: theme.colors.gray[2]
    }
  ];

  const recentJobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp',
      status: 'Active',
      applications: 45,
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'UX Designer',
      company: 'DesignStudio',
      status: 'Paused',
      applications: 23,
      posted: '1 week ago'
    },
    {
      id: 3,
      title: 'Backend Engineer',
      company: 'DataFlow',
      status: 'Active',
      applications: 67,
      posted: '3 days ago'
    }
  ];

  return (
    <Container size="xl" style={{ padding: '24px' }}>
      {/* Header */}
      <Group justify="space-between" style={{ marginBottom: '32px' }}>
        <div>
          <Title order={1} style={{ color: theme.colors.gray[2], marginBottom: '8px' }}>
            Job Management Dashboard
          </Title>
          <Text size="lg" color={theme.colors.gray[2]}>
            Manage your job postings and track applications
          </Text>
        </div>
        <Button
          leftSection={<IconPlus size={16} />}
          style={{
            backgroundColor: theme.colors.brand[0],
            borderRadius: '12px',
            padding: '12px 24px'
          }}
        >
          Create New Job
        </Button>
      </Group>

      {/* Stats Grid */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg" style={{ marginBottom: '32px' }}>
        {statsData.map((stat, index) => (
          <Card
            key={index}
            style={{
              padding: '24px',
              borderRadius: '16px',
              backgroundColor: 'white',
              border: `1px solid ${theme.colors.gray[1]}`,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Group justify="space-between" align="flex-start">
              <div>
                <Text size="sm" color={theme.colors.gray[2]} style={{ marginBottom: '4px' }}>
                  {stat.title}
                </Text>
                <Text size="xl" weight={700} color={theme.colors.gray[2]}>
                  {stat.value}
                </Text>
                <Text size="sm" color={stat.change.startsWith('+') ? 'green' : 'red'}>
                  {stat.change} from last month
                </Text>
              </div>
              <ThemeIcon
                size={48}
                radius="md"
                style={{ backgroundColor: `${stat.color}20`, color: stat.color }}
              >
                <stat.icon size={24} />
              </ThemeIcon>
            </Group>
          </Card>
        ))}
      </SimpleGrid>

      {/* Main Content Grid */}
      <Grid>
        {/* Recent Jobs */}
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Card
            style={{
              padding: '24px',
              borderRadius: '16px',
              backgroundColor: 'white',
              border: `1px solid ${theme.colors.gray[1]}`,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Group justify="space-between" style={{ marginBottom: '24px' }}>
              <Title order={3} style={{ color: theme.colors.gray[2] }}>
                Recent Job Postings
              </Title>
              <Button
                variant="outline"
                leftSection={<IconFilter size={16} />}
                style={{ borderRadius: '8px' }}
              >
                Filter
              </Button>
            </Group>

            <Stack gap="md">
              {recentJobs.map((job) => (
                <Card
                  key={job.id}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    backgroundColor: theme.colors.gray[0],
                    border: `1px solid ${theme.colors.gray[1]}`
                  }}
                >
                  <Group justify="space-between" align="center">
                    <div>
                      <Text weight={600} size="md" color={theme.colors.gray[2]}>
                        {job.title}
                      </Text>
                      <Text size="sm" color={theme.colors.gray[2]}>
                        {job.company} • {job.applications} applications • {job.posted}
                      </Text>
                    </div>
                    <Group gap="sm">
                      <Badge
                        color={job.status === 'Active' ? 'green' : 'orange'}
                        style={{ borderRadius: '8px' }}
                      >
                        {job.status}
                      </Badge>
                      <Group gap="xs">
                        <Button
                          size="xs"
                          variant="outline"
                          leftSection={<IconEye size={12} />}
                          style={{ borderRadius: '6px' }}
                        >
                          View
                        </Button>
                        <Button
                          size="xs"
                          variant="outline"
                          leftSection={<IconEdit size={12} />}
                          style={{ borderRadius: '6px' }}
                        >
                          Edit
                        </Button>
                        <Button
                          size="xs"
                          variant="outline"
                          color="red"
                          leftSection={<IconTrash size={12} />}
                          style={{ borderRadius: '6px' }}
                        >
                          Delete
                        </Button>
                      </Group>
                    </Group>
                  </Group>
                </Card>
              ))}
            </Stack>
          </Card>
        </Grid.Col>

        {/* Job Cards Preview */}
        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card
            style={{
              padding: '24px',
              borderRadius: '16px',
              backgroundColor: 'white',
              border: `1px solid ${theme.colors.gray[1]}`,
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}
          >
            <Title order={3} style={{ color: theme.colors.gray[2], marginBottom: '16px' }}>
              Featured Jobs
            </Title>
            <Stack gap="md">
              <JobCard
                company="Amazon"
                title="Full Stack Developer"
                experience="1-3 yr Exp"
                location="Onsite"
                salary="12LPA"
                timeAgo="24h Ago"
              />
            </Stack>
          </Card>
        </Grid.Col>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
