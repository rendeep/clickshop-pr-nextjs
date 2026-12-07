import type React from "react";
import { useState } from "react";
import { Send } from "lucide-react";
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }
  return (
    <form onSubmit={submit} className="contact-form">
      <h2>Send us a message</h2>
      <div className="form-two">
        <label>
          Your name
          <input
            className="form-control"
            name="name"
            placeholder="Enter your name"
            required
          />
        </label>
        <label>
          Email address
          <input
            className="form-control"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          className="form-control"
          name="message"
          rows={5}
          placeholder="How can we help?"
          required
        />
      </label>
      <button className="btn btn-primary" type="submit">
        <Send size={16} /> Send message
      </button>
      {sent && (
        <p role="status" className="form-success">
          Thanks for reaching out! This demo form was submitted. No email has
          been sent.
        </p>
      )}
    </form>
  );
}
