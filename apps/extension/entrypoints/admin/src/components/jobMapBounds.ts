type Coordinates = {
  longitude: number | string | null | undefined;
  latitude: number | string | null | undefined;
};

export function getJobMapBounds(jobs: Coordinates[]) {
  const points = jobs.flatMap((job) => {
    const longitude = Number(job.longitude);
    const latitude = Number(job.latitude);
    return job.longitude == null || job.latitude == null ||
      String(job.longitude).trim() === '' || String(job.latitude).trim() === '' ||
      !Number.isFinite(longitude) || !Number.isFinite(latitude)
      ? []
      : [[longitude, latitude]];
  });
  if (!points.length) return null;
  return [
    [Math.min(...points.map((point) => point[0])), Math.min(...points.map((point) => point[1]))],
    [Math.max(...points.map((point) => point[0])), Math.max(...points.map((point) => point[1]))],
  ] as [[number, number], [number, number]];
}
