export type Project = {
  slug: string;
  name: string;
  category: string;
  team: string;
  summary: string;
  role: string[];
  tech: string[];
  links: { label: string; url: string }[];
  color: string;
  shots: { src: string; alt: string }[];
};

const shot = (slug: string, file: string, alt: string) => ({
  src: `/projects/${slug}/${file}.jpg`,
  alt,
});

export const projects: Project[] = [
  {
    slug: "scamshield",
    name: "ScamShield",
    category: "Scam E-mail & Link Analyzer",
    team: "Solo",
    color: "#1e3a8a",
    summary:
      "A scam e-mail and link analyzer that gives a verdict, a risk score and the reasons in English, Hindi and Marathi.",
    role: [
      "Built checks for SPF, DKIM and DMARC, header hops, BK-Tree lookalike domains, domain age and live threat feeds.",
      "Trained a TF-IDF + SVM e-mail classifier (F1 0.98) and a Random Forest URL classifier (F1 0.81 on unseen domains), combined with a rule-based engine that explains each verdict.",
      "Delivered intake through Gmail forward, webmail, upload and FTP on a MySQL-backed job queue, with pytest tests, Docker Compose and GitHub Actions CI.",
    ],
    tech: ["Python", "FastAPI", "MySQL", "scikit-learn", "Docker"],
    links: [{ label: "GitHub", url: "https://github.com/ayushpathak241/scamshield" }],
    shots: [
      shot("scamshield", "2-verdict", "ScamShield verdict page with a risk score of 100 and the reasons"),
      shot("scamshield", "1-check", "ScamShield page for pasting a suspicious e-mail or link"),
      shot("scamshield", "3-verdict-hindi", "The same ScamShield verdict in Hindi"),
    ],
  },
  {
    slug: "goalpulse",
    name: "GoalPulse",
    category: "AI Task Planner",
    team: "Solo",
    color: "#14532d",
    summary: "A daily planner that classifies task intent, tracks completion and reports focus drift and conflicts.",
    role: [
      "Built a TF-IDF and Logistic Regression pipeline that classifies tasks into five intent categories, benchmarked against five other models with cross-validation on a synthetic dataset.",
      "Clustered daily completion data with K-Means and estimated completion likelihood with Logistic Regression, falling back to rules when history is limited.",
      "Built a validated REST API on SQLite, with pytest tests, GitHub Actions CI and a Docker image.",
    ],
    tech: ["Python", "scikit-learn", "Pandas", "SQLite", "Docker"],
    links: [{ label: "GitHub", url: "https://github.com/ayushpathak241/goalpulse" }],
    shots: [
      shot("goalpulse", "2-focus-scores", "GoalPulse weekly focus scores and task analysis"),
      shot("goalpulse", "1-planner", "GoalPulse monthly planner"),
    ],
  },
  {
    slug: "response",
    name: "Response",
    category: "Disaster Response Cloud System",
    team: "Team of 4",
    color: "#7c2d12",
    summary: "A disaster coordination platform for citizen reports, authorised dispatch and field response.",
    role: [
      "Deployed the team's platform on AWS: API on ECS Fargate with RDS PostgreSQL/PostGIS in a private VPC, front end on Amplify.",
      "Integrated Cognito (MFA) sign-in, IAM and Secrets Manager access, an SNS/SQS/Lambda event pipeline and private S3 evidence storage.",
      "Containerised the API with Docker, automated builds and tests with GitHub Actions, and monitored it with CloudWatch.",
    ],
    tech: ["AWS", "Docker", "PostgreSQL", "GitHub Actions"],
    links: [{ label: "Live demo", url: "https://dev.d3ptjwzgm7v85b.amplifyapp.com/" }],
    shots: [
      shot("response", "1-landing", "Response sign-in page"),
      shot("response", "2-report", "Response incident report form"),
      shot("response", "3-dispatch", "Response team assignment screen"),
      shot("response", "4-teams", "Response teams and resources screen"),
      shot("response", "5-admin", "Response administration screen"),
    ],
  },
];
