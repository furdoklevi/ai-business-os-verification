"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function StatusForm() {
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim()) {
      setError("Please enter a message before sending.");
      setStatus("error");
      return;
    }
    setError("");
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
    }, 400);
  }

  if (status === "success") {
    return (
      <p className="form-success" role="status">
        Message recorded. This form is not yet connected to a delivery
        endpoint, so nothing was sent to a server.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "message-error" : undefined}
          required
        />
        {status === "error" && (
          <p id="message-error" className="field-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="contact">Contact (optional)</label>
        <input
          id="contact"
          name="contact"
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="btn btn-secondary"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
