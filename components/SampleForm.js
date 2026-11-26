"use client";
import { useState } from "react";

export default function SampleForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e) {
    e.preventDefault();
    // TODO: send to your API route, Formspree, or email service
    setSent(true);
    e.target.reset();
  }
  return (
    <form onSubmit={onSubmit}>
      <input required placeholder="Your name" />
      <input required placeholder="School name" />
      <input required type="tel" placeholder="Phone number" />
      <input required placeholder="City" />
      <button className="btn" type="submit">Request Sample</button>
      {sent && <div className="ok">Thank you! We will contact you soon.</div>}
    </form>
  );
}
