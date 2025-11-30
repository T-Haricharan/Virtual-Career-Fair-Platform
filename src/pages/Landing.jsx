import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="page">
      <h1>Career Fair Platform</h1>
      <p>The best place to explore career opportunities.</p>

      <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
    </div>
  );
}
