"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";

type Status = { kind: "idle" | "sending" | "ok" | "error" | "invalid"; text?: string };

/** Contact form posting to FormSubmit (no backend needed). */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("comments") || "").trim();
    if (!name || !email || !message) {
      setStatus({ kind: "invalid", text: "Please fill in your name, email and message." });
      return;
    }
    setStatus({ kind: "sending", text: "Sending..." });
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // _url: the page the message came from (shown in the email); _honey: spam trap, empty for people.
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: "New message from portfolio site",
          _template: "table",
          _url: window.location.href,
          _honey: String(data.get("_honey") || ""),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: "ok", text: `Thanks ${name}, your message has been sent. I will get back to you soon.` });
      form.reset();
    } catch {
      setStatus({ kind: "error", text: `Something went wrong. Please email me directly at ${profile.email}.` });
    }
  };

  const icon = status.kind === "sending" ? "fa-spinner fa-spin" : status.kind === "ok" ? "fa-check" : "fa-circle-exclamation";

  return (
    <div id="contact-form">
      <div id="message" className={status.kind !== "idle" ? "is-visible" : ""}>
        {status.text && (
          <>
            <i className={`fa-solid ${icon}`}></i> {status.text}
          </>
        )}
      </div>
      <form onSubmit={onSubmit} id="ouneeb-contact" noValidate>
        <div className="input-wrap">
          <i className="fa-solid fa-user-plus"></i>
          <input name="name" type="text" id="name" placeholder="Your name" required />
        </div>
        <div className="input-wrap">
          <i className="fa-solid fa-envelope"></i>
          <input name="email" type="text" id="email" placeholder="Your email" required />
        </div>
        <textarea name="comments" id="comments" placeholder="Tell me about your project" required></textarea>
        <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
        <button type="submit" id="submit" className="btn hide-icon" disabled={status.kind === "sending"}>
          <i className="fa-solid fa-caret-right"></i>
          <span>Send Message</span>
        </button>
      </form>
    </div>
  );
}
