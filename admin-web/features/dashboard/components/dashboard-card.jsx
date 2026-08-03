import Link from "next/link";

export default function DashboardCard({ title, value, description, href }) {
  return (
    <Link href={href} className="dashboard-card">
      <span className="card-value">{value}</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <span className="card-link">Open section</span>
    </Link>
  );
}
