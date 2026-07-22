import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";
import { contactInfo } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

type Status = "idle" | "sending" | "success" | "error";

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

const inputClasses =
  "mt-1.5 block w-full rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-zinc-800 dark:text-white";

export function Contact() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID) {
      console.error(
        "Missing EmailJS environment variables. See .env.example.",
      );
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 7000);
      return;
    }

    setStatus("sending");
    const formData = new FormData(form);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.get("name"),
          from_email: formData.get("email"),
          message: formData.get("message"),
          to_email: contactInfo.email,
        },
        { publicKey: PUBLIC_KEY },
      );
      setStatus("success");
      form.reset();
      window.setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error(error);
      setStatus("error");
      window.setTimeout(() => setStatus("idle"), 7000);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`reveal rounded-xl border border-zinc-200 p-8 dark:border-zinc-800 ${visible ? "animate" : ""}`}
    >
      <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">
        Get in touch
      </h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Have a role or project in mind? Send a message directly.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="name"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className={inputClasses}
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className={inputClasses}
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className={inputClasses}
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
        {status === "success" && (
          <div className="rounded-md bg-emerald-50 p-3 text-center text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            Thank you for your message! I will get back to you shortly.
          </div>
        )}
        {status === "error" && (
          <div className="rounded-md bg-red-50 p-3 text-center text-sm font-medium text-red-700 dark:bg-red-500/10 dark:text-red-400">
            Sorry, there was an error sending your message. Please try again
            or email me directly.
          </div>
        )}
      </form>
    </section>
  );
}
