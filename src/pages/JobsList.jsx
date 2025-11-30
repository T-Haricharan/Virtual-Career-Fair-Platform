import { Link } from "react-router-dom";
import { jobs } from "../data/jobs";

export default function JobsList() {
  return (
    <div className="page">
      <h2>Available Jobs</h2>

      <div className="job-grid">
        {jobs.map((job) => (
          <Link key={job.id} to={`/jobs/${job.id}`} className="job-card">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <p>{job.location}</p>
            <span className="badge">{job.type}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
