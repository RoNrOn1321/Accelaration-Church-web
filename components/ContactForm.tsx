"use client";

import React, { useState, useEffect } from "react";
import { Loader2, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import {
  churchConfig,
  INQUIRY_TOPICS,
  type InquiryTopic,
} from "@/config/church";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [topic, setTopic] = useState<InquiryTopic>("Plan Your Visit");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState<FormStatus>("idle");
  const [submittedTopic, setSubmittedTopic] =
    useState<InquiryTopic>("Plan Your Visit");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const handleTopicSelect = (event: Event) => {
      const customEvent = event as CustomEvent<InquiryTopic>;
      if (
        customEvent.detail &&
        INQUIRY_TOPICS.includes(customEvent.detail)
      ) {
        setTopic(customEvent.detail);
        setStatus("idle");
      }
    };

    window.addEventListener("select-inquiry-topic", handleTopicSelect);
    return () =>
      window.removeEventListener("select-inquiry-topic", handleTopicSelect);
  }, []);

  const messagePlaceholder =
    topic === "Plan Your Visit"
      ? "Let us know which gathering you'd like to visit (Sunday 7:00 AM or Wednesday 7:00 PM), if you're bringing family, or any questions you have."
      : topic === "Join a G12 Cell Group"
        ? "Tell us a little about yourself and your area in Tandag City so we can connect you with a welcoming G12 Cell Group."
        : topic === "Campus Ministry"
          ? "Share your school or college in Tandag City and how we can connect you with our Campus Ministry community."
          : topic === "Worship / Ministry"
            ? "Share your interest in connecting with our Worship Ministry or serving at Acceleration Church."
            : "How can our team help or answer your questions?";

  const buildFallbackMailto = () => {
    const subject = `[${topic}] Website Message from ${name || "Visitor"}`;
    const body = [
      `Topic: ${topic}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      "",
      "Message:",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    return `mailto:${churchConfig.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? "";
    if (!accessKey || accessKey === "your_web3forms_access_key_here") {
      setStatus("error");
      setErrorMessage(
        "Form key (NEXT_PUBLIC_WEB3FORMS_KEY) is not configured yet. You can email us directly using the button below."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const payload: Record<string, string> = {
        access_key: accessKey,
        from_name: `${churchConfig.identity.name} — Website Contact`,
        subject: `[${topic}] Message from ${name.trim()}`,
        inquiry_topic: topic,
        name: name.trim(),
        email: email.trim(),
        replyto: email.trim(),
        message: message.trim(),
        botcheck: "",
      };

      if (phone.trim()) {
        payload.phone = phone.trim();
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setSubmittedTopic(topic);
        setStatus("success");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(
          result?.message ||
            "We couldn't send your message right now. Please try again or reach us directly via email or Facebook."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network connection issue while sending your message. Please try again or email us directly below."
      );
    }
  };

  return (
    <div
      id="contact-form"
      className="scroll-mt-24 rounded-xl border border-stone-200 bg-white p-6 sm:p-8 lg:p-10"
    >
      <h3 className="font-display text-2xl font-semibold tracking-tight text-charcoal-950 sm:text-3xl">
        Contact &amp; Plan Your Visit
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-warm-600 sm:text-base">
        Planning your first visit, looking for a G12 Cell Group or Campus
        Ministry, or have a question? Send us a note and our team will reply
        soon.
      </p>

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-7 rounded-lg border border-emerald-200 bg-emerald-50/90 p-6 text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <h4 className="font-display text-lg font-medium">
                Message Sent — Thank You
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                We&apos;ve received your <strong>{submittedTopic}</strong>{" "}
                message and look forward to connecting with you soon in Brgy.
                Mabua, Tandag City.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Send Another Message
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          {/* Web3Forms Honeypot Spam Guard */}
          <input
            type="checkbox"
            name="botcheck"
            checked={botcheck}
            onChange={(e) => setBotcheck(e.target.checked)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {/* Topic Selector */}
          <div>
            <span className="block text-sm font-semibold text-charcoal-950">
              How can we connect with you?
            </span>
            <div
              role="radiogroup"
              aria-label="Inquiry topic"
              className="mt-2.5 flex flex-wrap gap-2"
            >
              {INQUIRY_TOPICS.map((item) => {
                const selected = topic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    disabled={status === "submitting"}
                    onClick={() => setTopic(item)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                      selected
                        ? "bg-brand-500 text-white"
                        : "border border-stone-200 bg-warm-50 text-charcoal-800 hover:border-brand-300 hover:bg-brand-50"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold text-charcoal-950"
              >
                Your Name <span className="text-brand-600">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={status === "submitting"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-950 placeholder:text-warm-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold text-charcoal-950"
              >
                Email Address <span className="text-brand-600">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={status === "submitting"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-950 placeholder:text-warm-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-charcoal-950"
            >
              Mobile / Phone{" "}
              <span className="font-normal text-warm-500">(Optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              disabled={status === "submitting"}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 09XX XXX XXXX"
              className="mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-950 placeholder:text-warm-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-charcoal-950"
            >
              Message <span className="text-brand-600">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              disabled={status === "submitting"}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={messagePlaceholder}
              className="mt-1.5 block w-full resize-y rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-950 placeholder:text-warm-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
            />
          </div>

          {status === "error" && (
            <div
              role="alert"
              className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div>
                  <p className="font-medium">{errorMessage}</p>
                  <a
                    href={buildFallbackMailto()}
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-600"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email {churchConfig.contact.email} Directly
                  </a>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
