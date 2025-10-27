import React, { useState } from "react";
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    alert("This is a demo form. Copy the project and hook to your backend.");
  };

  return (
    <div className="container-max px-6 py-20">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <form onSubmit={submit} className="max-w-2xl grid gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handle}
          className="p-3 rounded border"
          placeholder="Your name"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handle}
          className="p-3 rounded border"
          placeholder="Your email"
          type="email"
          required
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handle}
          className="p-3 rounded border h-40"
          placeholder="Message"
          required
        />
        <button className="px-5 py-3 rounded bg-primary text-white w-max">
          Send message
        </button>
      </form>
    </div>
  );
}
