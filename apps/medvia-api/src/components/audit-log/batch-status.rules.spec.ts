import { FAILED_WINDOW_MS, recentFailures } from './batch-status.rules';

describe('recentFailures', () => {
	const now = new Date('2026-12-01T09:00:00Z');
	const ago = (ms: number) => now.getTime() - ms;

	it('counts nothing in an empty list', () => {
		expect(recentFailures([], now)).toBe(0);
	});

	it('counts failures inside the last 24 hours', () => {
		expect(
			recentFailures([{ finishedOn: ago(60_000) }, { finishedOn: ago(23 * 3_600_000) }], now),
		).toBe(2);
	});

	it('drops failures older than the window — the month-old sweep', () => {
		expect(
			recentFailures([{ finishedOn: ago(28 * 24 * 3_600_000) }, { finishedOn: ago(60_000) }], now),
		).toBe(1);
	});

	it('keeps a failure exactly at the edge of the window', () => {
		expect(recentFailures([{ finishedOn: ago(FAILED_WINDOW_MS) }], now)).toBe(1);
		expect(recentFailures([{ finishedOn: ago(FAILED_WINDOW_MS + 1) }], now)).toBe(0);
	});

	it('skips a job without finishedOn', () => {
		expect(recentFailures([{}, { finishedOn: null }], now)).toBe(0);
	});
});
