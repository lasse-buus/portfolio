// Lays out the "What I've pushed lately" chart: 12 weekly columns,
// the current week last. Run on the server (getStaticProps) so the
// server and the browser agree on which week is "now".
import { dayMonth, formatDate } from "./dates";

export const WEEKS = 12;
const WEEK = 7 * 24 * 60 * 60 * 1000;
const SHADES = 5;

const monday = (d) => {
	const day = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
	day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
	return day.getTime();
};

// 1 = eleven weeks ago, 12 = this week. Older pushes stay in column 1.
export const weekColumn = (pushedAt, now = new Date()) =>
	Math.min(WEEKS, Math.max(1, WEEKS - Math.round((monday(now) - monday(new Date(pushedAt))) / WEEK)));

// Month names above the week that contains the 1st; the first week is always labelled.
export const monthLabels = (now = new Date()) => {
	const first = monday(now) - (WEEKS - 1) * WEEK;
	const labels = [];
	for (let i = 0; i < WEEKS; i++) {
		const start = new Date(first + i * WEEK);
		const firstOfMonth = Array.from({ length: 7 }, (_, d) => new Date(start.getTime() + d * 24 * 60 * 60 * 1000)).find(
			(d) => d.getUTCDate() === 1
		);
		if (i === 0 || firstOfMonth) {
			labels.push({ week: i + 1, label: formatDate((firstOfMonth || start).toISOString(), { month: "short" }) });
		}
	}
	return labels;
};

// Adds week, date label and shade (1 = newest push day) to each repo, newest first.
export const layoutRepos = (repos, now = new Date()) => {
	const sorted = repos
		.filter((r) => r.pushed_at)
		.sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
	const days = [...new Set(sorted.map((r) => r.pushed_at.slice(0, 10)))];
	return sorted.map((repo) => ({
		...repo,
		week: weekColumn(repo.pushed_at, now),
		pushedLabel: dayMonth(repo.pushed_at),
		shade: Math.min(SHADES, days.indexOf(repo.pushed_at.slice(0, 10)) + 1),
	}));
};
