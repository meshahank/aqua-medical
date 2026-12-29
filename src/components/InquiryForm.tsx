"use client";

import { useState } from "react";
import { house } from "@/lib/content";

type FormState = {
  name: string;
  email: string;
  dates: string;
  message: string;
};

const initial: FormState = { name: "", email: "", dates: "", message: "" };

function buildMailto(form: FormState): string {
  const subject = `Inquiry from ${form.name || "the website"}`;
  const lines = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.dates ? `Dates: ${form.dates}` : null,
    "",
    form.message,
  ];
  return `mailto:${house.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(lines.filter((l) => l !== null).join("\n"))}`;
}

export default function InquiryForm() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm({ ...form, [key]: e.target.value });

  return (
    <form
      className="inquiry-form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="form-row">
        <label className="field">
          <span className="field-label">Name</span>
          <input
            id="q-name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            placeholder="Your full name"
          />
        </label>
        <label className="field">
          <span className="field-label">Email</span>
          <input
            id="q-email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="field">
        <span className="field-label">Dates &amp; party size <em>(optional)</em></span>
        <input
          id="q-dates"
          type="text"
          value={form.dates}
          onChange={set("dates")}
          placeholder="e.g. two nights in June, party of two"
        />
      </label>

      <label className="field">
        <span className="field-label">Note</span>
        <textarea
          id="q-message"
          rows={5}
          required
          value={form.message}
          onChange={set("message")}
          placeholder="Room preferences, occasions, anything the front desk should know."
        />
      </label>

      <button type="submit" className="btn-ink">
        Send the note
      </button>

      {sent ? (
        <div className="form-status" role="status">
          <p className="form-status-head">DEMO FORM — NOTHING WAS SENT</p>
          <p>
            Thank you, {form.name || "friend"}. This is a demonstration site:
            your note was captured in this browser only and has not reached the
            house. To write to the front desk for real, open the mail app with
            everything pre-filled, or call directly.
          </p>
          <div className="form-status-actions">
            <a
              className="btn-under btn-under-light"
              href={buildMailto(form)}
              target="_blank"
              rel="noreferrer"
            >
              Open your mail app with the note
            </a>
            <a className="btn-under btn-under-light" href={house.phoneHref}>
              Call {house.phone}
            </a>
          </div>
        </div>
      ) : null}
    </form>
  );
}
