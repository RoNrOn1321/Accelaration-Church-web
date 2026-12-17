"use client";

import React, { useState } from "react";
import {
  Lock,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Mail,
} from "lucide-react";
import { churchConfig } from "@/config/church";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function PrayerRequestForm() {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [prayerMessage, setPrayerMessage] = useState("");
  const [isConfidential, setIsConfidential] = useState(false);
  const [botcheck, setBotcheck] = useState(false);

  const [status, setStatus] = useState<FormStatus>("idle");
  const [submittedConfidential, setSubmittedConfidential] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const buildFallbackMailto = () => {
    const subject = isConfidential
      ? `[CONFIDENTIAL - PASTORS ONLY] Prayer Request from ${name || "Visitor"}`
      : `Prayer Request from ${name || "Visitor"}`;
    const body = [
      `Name: ${name}`,
      contactInfo ? `Contact: ${contactInfo}` : "",
      `Confidentiality: ${
        isConfidential
          ? "Keep confidential / Pastors only"
          : "General Prayer Team"
      }`,
      "",
      "Prayer Request:",
      prayerMessage,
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
        "Form key (NEXT_PUBLIC_WEB3FORMS_KEY) is not configured yet. You can send your prayer request directly via email below."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const trimmedContact = contactInfo.trim();
      const payload: Record<string, string | boolean> = {
        access_key: accessKey,
        from_name: `${churchConfig.identity.name} — Prayer Request`,
        subject: isConfidential
          ? `[CONFIDENTIAL - PASTORS ONLY] Prayer Request from ${name.trim()}`
          : `Prayer Request from ${name.trim()}`,
        name: name.trim(),
        confidentiality: isConfidential
          ? "CONFIDENTIAL — Keep confidential / Pastors only"
          : "Standard Church Prayer Team",
        keep_confidential_pastors_only: isConfidential ? "Yes" : "No",
        prayer_request: prayerMessage.trim(),
        botcheck: "",
      };

      if (trimmedContact) {
        payload.contact_email_or_phone = trimmedContact;
        if (trimmedContact.includes("@")) {
          payload.replyto = trimmedContact;
        }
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
        setSubmittedConfidential(isConfidential);
        setStatus("success");
        setName("");
        setContactInfo("");
        setPrayerMessage("");
        setIsConfidential(false);
      } else {
        setStatus("error");
        setErrorMessage(
          result?.message ||
            "We couldn't deliver your prayer request right now. Please try again or email us directly below."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network connection issue while sending your prayer request. Please try again or use the direct email button below."
      );
    }
  };

  return (
    <div
      id="prayer"
      className="scroll-mt-24 rounded-xl border border-stone-200 bg-warm-50 p-6 sm:p-8 lg:p-10"
    >
      <h3 className="font-display text-2xl font-semibold tracking-tight text-charcoal-950 sm:text-3xl">
        Submit a Prayer Request
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-warm-600 sm:text-base">
        You don&apos;t have to carry life&apos;s burdens alone. Share how our
        pastors and prayer team can stand with you and your family in prayer.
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
                Prayer Request Received
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                Thank you for trusting {churchConfig.identity.name} to pray with
                you.
                {submittedConfidential
                  ? " Your request has been marked Confidential (Pastors Only) and shared privately with pastoral leadership."
                  : " Our prayer team will be lifting your request up in prayer."}
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                Submit Another Prayer Request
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

          <div>
            <label
              htmlFor="prayer-name"
              className="block text-sm font-semibold text-charcoal-950"
            >
              Your Name <span className="text-brand-600">*</span>
            </label>
            <input
              id="prayer-name"
              name="name"
              type="text"
              required
              disabled={status === "submitting"}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Juan Dela Cruz"
              className="mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-950 placeholder:text-warm-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="prayer-contact"
              className="block text-sm font-semibold text-charcoal-950"
            >
              Email or Phone{" "}
              <span className="font-normal text-warm-500">(Optional)</span>
            </label>
            <input
              id="prayer-contact"
              name="contact"
              type="text"
              disabled={status === "submitting"}
              value={contactInfo}
              onChange={(e) => setContactInfo(e.target.value)}
              placeholder="Optional — if you'd like a pastor to follow up"
              className="mt-1.5 block w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-950 placeholder:text-warm-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="prayer-message"
              className="block text-sm font-semibold text-charcoal-950"
            >
              Prayer Request <span className="text-brand-600">*</span>
            </label>
            <textarea
              id="prayer-message"
              name="message"
              rows={4}
              required
              disabled={status === "submitting"}
              value={prayerMessage}
              onChange={(e) => setPrayerMessage(e.target.value)}
              placeholder="How can we pray for you and your family?"
              className="mt-1.5 block w-full resize-y rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-charcoal-950 placeholder:text-warm-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:opacity-60"
            />
          </div>

          {/* Keep Confidential / Pastors Only Checkbox */}
          <label
            htmlFor="prayer-confidential"
            className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors ${
              isConfidential
                ? "border-brand-500 bg-brand-50/70"
                : "border-stone-200 bg-white hover:border-stone-300"
            }`}
          >
            <input
              id="prayer-confidential"
              name="confidential"
              type="checkbox"
              disabled={status === "submitting"}
              checked={isConfidential}
              onChange={(e) => setIsConfidential(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 rounded border-stone-300 accent-brand-500 focus:ring-brand-500"
            />
            <div className="text-sm">
              <span className="flex items-center gap-1.5 font-semibold text-charcoal-950">
                <Lock className="h-3.5 w-3.5 text-brand-600" />
                Keep confidential / Pastors only
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-warm-600">
                Check this box if your request is private and should only be
                shared with Senior Pastor{" "}
                {churchConfig.leadership.seniorPastor.name} and pastoral
                leadership.
              </span>
            </div>
          </label>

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
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-charcoal-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-charcoal-800"
                  >
                    <Mail className="h-3.5 w-3.5 text-brand-400" />
                    Send Directly to {churchConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-charcoal-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-charcoal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-brand-400" />
                Sending Prayer Request...
              </>
            ) : (
              "Send Prayer Request"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
