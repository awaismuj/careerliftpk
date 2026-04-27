import jobs from "@/data/jobs.json";
import type { Job } from "@/types/job";

export function getAllJobs(): Job[] {
  return [...(jobs as Job[])].sort((a, b) =>
    b.postedAtISO.localeCompare(a.postedAtISO)
  );
}

export function getJobBySlug(slug: string): Job | undefined {
  return (jobs as Job[]).find((j) => j.slug === slug);
}

export const jobCities = ["Lahore", "Karachi", "Islamabad", "Faisalabad", "Multan", "Remote"] as const;
export const jobTypes = ["Full-time", "Part-time", "Remote"] as const;
export const jobCategories = ["IT", "Sales", "Customer Support", "Marketing", "Finance", "Operations"] as const;

