/**
 * The dashboard's "failed" means "something broke lately", not "something ever broke": a sweep
 * that lost its database connection once a month ago, and succeeded every five minutes since,
 * is not a problem to show in red.
 */
export const FAILED_WINDOW_MS = 24 * 60 * 60 * 1000;

/** How many failed jobs the dashboard reads at most — the newest first. */
export const FAILED_READ_LIMIT = 200;

/** Failed jobs that finished within the window. A job without `finishedOn` is not counted. */
export function recentFailures(
	jobs: { finishedOn?: number | null }[],
	now: Date,
	windowMs = FAILED_WINDOW_MS,
): number {
	const since = now.getTime() - windowMs;
	return jobs.filter((job) => typeof job.finishedOn === 'number' && job.finishedOn >= since).length;
}
