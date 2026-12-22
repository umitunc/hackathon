export const PHYSICAL_API_SNIPPET = `GET /api/v1/hackathons/ai-health-2027
{
  "mode": "hybrid",
  "window": {
    "starts_at": "2027-05-15T09:00:00+03:00",
    "ends_at": "2027-05-16T18:00:00+03:00"
  },
  "mentor_quota": {
    "approved_mentors": 20,
    "accepted_teams": 18,
    "rule": "accepted_teams <= approved_mentors"
  },
  "qr_checkin": "enabled"
}`;

export const REMOTE_WS_SNIPPET = `WSS /app/hackathon.2027.presence
{
  "event": "session.heartbeat",
  "team_id": "team-nova",
  "state": "active",
  "active_seconds": 38420,
  "github_cutoff": {
    "locked_release": "v1.4.0",
    "locked_commit_sha": "8f3c2a1",
    "post_deadline_commits": "auto_invalid"
  }
}`;

export const TRANSPARENCY_API_SNIPPET = `GET /api/v1/hackathons/ai-health-2027/transparency
{
  "constitution_version": "v2.4-override",
  "rubric_weight_total": 100,
  "criteria": [
    { "key": "architecture_solid", "weight": 30 },
    { "key": "innovation_impact", "weight": 25 },
    { "key": "uxigl_design", "weight": 20 },
    { "key": "live_demo", "weight": 25 }
  ],
  "verify_url": "https://hackathon.truncgil.com/verify/TRG-2027-8F3C"
}`;

export const SHARED_TECH_STACK = [
  'Laravel 12',
  'Laravel Reverb WS',
  'React 19',
  'TypeScript 5.8',
  'truncgil-uxigl',
  'MySQL 8',
  'Redis Queue & Pub/Sub',
  'GitHub API & Webhooks',
  'Sanctum RBAC',
  'Clean Architecture',
  'SOLID Services',
  'Playwright E2E',
  'Pest / PHPUnit',
  'Docker Compose',
] as const;

export const SHARED_QUICKSTART_COMMAND =
  'git clone https://github.com/umitunc/hackathon && cd hackathon && docker compose up -d';
