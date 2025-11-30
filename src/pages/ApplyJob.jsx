import { useParams } from "react-router-dom";
import { jobs } from "../data/jobs";
import { useState } from "react";

export default function ApplyJob() {
  const { id } = useParams();
  const job = jobs.find(j => j.id === Number(id));

  const [form, setForm] = useState({
    name: "",
    email: "",
    resume: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    alert("Application submitted!");
  };

  return (
    <div className="page">
      <h2>Apply for {job.title}</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Your Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="resume" placeholder="Resume Link" onChange={handleChange} />

        <button className="btn-primary">Submit</button>
      </form>
    </div>
  );
}
