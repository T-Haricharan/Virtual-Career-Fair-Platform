import { useParams, Link } from "react-router-dom";
import { jobs } from "../data/jobs";

export default function JobDetails() {
  const { id } = useParams();
  const job = jobs.find(j => j.id === Number(id));

  if (!job) return <p>Job not found</p>;

  return (
    <div className="page">
      <h2>{job.title}</h2>

      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.type}</p>

      <h3>Description</h3>
      <p>{job.description}</p>

      <h3>Requirements</h3>
      <p>{job.requirements}</p>

      <Link className="btn-primary" to={`/apply/${job.id}`}>
        Apply Now
      </Link>
    </div>
  );
}
