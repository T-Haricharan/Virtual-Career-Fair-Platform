import { useState } from "react";

export default function PostJob() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "",
    description: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    alert("Job posted!");
  };

  return (
    <div className="page">
      <h2>Post a Job</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input name="title" placeholder="Job Title" onChange={handleChange} />
        <input name="company" placeholder="Company" onChange={handleChange} />
        <input name="location" placeholder="Location" onChange={handleChange} />
        <input name="type" placeholder="Job Type" onChange={handleChange} />
        <textarea name="description" placeholder="Description" onChange={handleChange}></textarea>

        <button className="btn-primary">Post Job</button>
      </form>
    </div>
  );
}
