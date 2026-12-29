import type { JobData } from '../data/JobData';

export function getJobMapBounds(jobs: Pick<JobData, 'longitude' | 'latitude'>[]) {
  const points = jobs.filter(
    (job) => Number.isFinite(job.longitude) && Number.isFinite(job.latitude)
  );
  if (!points.length) return null;
  return [
    [Math.min(...points.map((job) => job.longitude)), Math.min(...points.map((job) => job.latitude))],
    [Math.max(...points.map((job) => job.longitude)), Math.max(...points.map((job) => job.latitude))],
  ] as [[number, number], [number, number]];
}
