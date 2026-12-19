import https from "node:https";
import { createServerFn } from "@tanstack/react-start";

export interface ContributionDay {
	contributionCount: number;
	date: string;
}

export interface ContributionWeek {
	contributionDays: ContributionDay[];
}

export interface GitHubData {
	totalContributions: number;
	weeks: ContributionWeek[];
}

// Personal and work accounts; their calendars are summed day by day.
const LOGINS = ["ngethan", "EthanNg-sedrus"];

const QUERY = `
query {
${LOGINS.map(
	(login, i) => `  u${i}: user(login: "${login}") {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
          }
        }
      }
    }
  }`,
).join("\n")}
}
`;

function graphqlRequest(
	token: string,
	query: string,
): Promise<{ statusCode: number; data: string }> {
	return new Promise((resolve, reject) => {
		const postData = JSON.stringify({ query });
		const req = https.request(
			{
				hostname: "api.github.com",
				path: "/graphql",
				method: "POST",
				headers: {
					Authorization: `bearer ${token}`,
					"Content-Type": "application/json",
					"User-Agent": "portfolio-v3",
					"Content-Length": Buffer.byteLength(postData),
				},
			},
			(res) => {
				let data = "";
				res.on("data", (chunk) => {
					data += chunk;
				});
				res.on("end", () => {
					resolve({ statusCode: res.statusCode ?? 0, data });
				});
			},
		);
		req.on("error", reject);
		req.write(postData);
		req.end();
	});
}

export const fetchGitHubData = createServerFn({ method: "GET" }).handler(
	async (): Promise<GitHubData | null> => {
		const token = process.env.VITE_GITHUB_TOKEN || process.env.GITHUB_TOKEN;

		if (!token) {
			console.warn("GITHUB_TOKEN not set, using fallback data");
			return null;
		}

		try {
			const { statusCode, data } = await graphqlRequest(token, QUERY);
			const json = JSON.parse(data);

			if (statusCode !== 200 || !json.data) {
				console.error("GitHub API error:", statusCode, json.errors);
				return null;
			}

			// A login that fails to resolve comes back null; skip it.
			const calendars = (
				Object.values(json.data) as ({
					contributionsCollection: { contributionCalendar: GitHubData };
				} | null)[]
			).flatMap((user) =>
				user ? [user.contributionsCollection.contributionCalendar] : [],
			);
			if (calendars.length === 0) return null;

			const extra = new Map<string, number>();
			for (const calendar of calendars.slice(1)) {
				for (const week of calendar.weeks) {
					for (const day of week.contributionDays) {
						extra.set(
							day.date,
							(extra.get(day.date) ?? 0) + day.contributionCount,
						);
					}
				}
			}

			return {
				totalContributions: calendars.reduce(
					(sum, calendar) => sum + calendar.totalContributions,
					0,
				),
				weeks: calendars[0].weeks.map((week) => ({
					contributionDays: week.contributionDays.map((day) => ({
						date: day.date,
						contributionCount:
							day.contributionCount + (extra.get(day.date) ?? 0),
					})),
				})),
			};
		} catch (error) {
			console.error("Failed to fetch GitHub data:", error);
			return null;
		}
	},
);
