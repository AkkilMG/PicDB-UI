"use client";

import type React from "react";
import { useState } from "react";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { saveReport } from "@/lib/report";

interface FormData {
  report: string;
  contact: string;
  link: string;
}

export default function EmailForm({ data }: { data: any }) {
  const [formData, setFormData] = useState<FormData>({
    report: "",
    contact: "",
    link: "",
  });

  const [otherReason, setOtherReason] = useState<string>("");
  const [isEmailValid, setIsEmailValid] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLinkValid, setIsLinkValid] = useState<boolean | null>(null);

  const reportOptions = [
    { value: "violent", label: data.options.violent },
    { value: "restricted", label: data.options.restricted },
    { value: "18+", label: data.options.adult },
    { value: "copyright", label: data.options.copyright },
    { value: "hate", label: data.options.hate },
    { value: "misinfo", label: data.options.misinfo },
    { value: "spam", label: data.options.spam },
    { value: "sensitive", label: data.options.sensitive },
    { value: "privacy", label: data.options.privacy },
    { value: "others", label: data.options.others },
  ];

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateLink = (link: string): boolean => {
    const urlRegex =
      /^https:\/\/(picdb\.Arkynox\.workers\.dev\/(d|download|v|view)\/[A-Za-z0-9]+|picdb-api\.Arkynox\.com\/(d|download|v|view)\/[A-Za-z0-9]+)$/;
    return urlRegex.test(link);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "contact") {
      setIsEmailValid(value === "" ? null : validateEmail(value));
    }

    if (name === "link") {
      setIsLinkValid(value === "" ? null : validateLink(value));
    }
  };

  const handleReportChange = (value: string) => {
    setFormData((prev) => ({ ...prev, report: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.report) {
      alert(data.form.errors.selectReport);
      return;
    }

    if (!formData.contact || !isEmailValid) {
      alert(data.form.errors.invalidContact);
      return;
    }

    if (!formData.link) {
      alert(data.form.errors.enterLink);
      return;
    }

    if (formData.report === "others" && !otherReason) {
      alert(data.form.errors.specifyReason);
      return;
    }

    if (formData.report === "others") {
      setFormData((prev) => ({ ...prev, report: otherReason }));
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const send = await saveReport({ ...formData });
      if (send.success) {
        alert(data.form.errors.success);
        window.location.href = "/dashboard";
      } else {
        alert(data.form.errors.failed);
      }

      setFormData({ report: "", contact: "", link: "" });
      setIsEmailValid(null);
      setIsLinkValid(null);
    } catch (error) {
      console.log("Error sending notification:", error);
      alert(data.form.errors.failed);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app-card overflow-hidden">
      <form onSubmit={handleSubmit}>
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold text-ink">{data.form.title}</h2>
        </div>

        <div className="space-y-5 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="report" className="app-label">
                {data.form.type}
              </label>
              <select
                id="report"
                value={formData.report}
                onChange={(e) => handleReportChange(e.target.value)}
                className="app-input"
              >
                <option value="">{data.form.selectPlaceholder}</option>
                {reportOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} ({option.value})
                  </option>
                ))}
              </select>
            </div>
            {formData.report === "others" && (
              <div className="space-y-1.5">
                <label htmlFor="otherReason" className="app-label">
                  {data.form.reason}
                </label>
                <input
                  type="text"
                  id="otherReason"
                  value={otherReason}
                  onChange={(e) => setOtherReason(e.target.value)}
                  placeholder={data.form.otherPlaceholder}
                  className="app-input"
                />
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact" className="app-label">
              {data.form.contact}
            </label>
            <div className="relative">
              <input
                id="contact"
                name="contact"
                type="email"
                value={formData.contact}
                onChange={handleChange}
                placeholder={data.form.contactPlaceholder}
                className={`app-input pr-10 ${
                  isEmailValid === false
                    ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                    : isEmailValid === true
                      ? "border-leaf/60"
                      : ""
                }`}
              />
              {isEmailValid !== null && (
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                  {isEmailValid ? (
                    <Check className="h-4 w-4 text-leaf" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-red-500" />
                  )}
                </div>
              )}
            </div>
            {isEmailValid === false && (
              <p className="text-xs text-red-500">{data.form.invalidEmail}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="link" className="app-label">
              {data.form.link}
            </label>
            <div className="relative">
              <input
                id="link"
                name="link"
                type="text"
                value={formData.link}
                onChange={handleChange}
                placeholder={data.form.linkPlaceholder}
                className={`app-input pr-10 ${
                  isLinkValid === false
                    ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                    : isLinkValid === true
                      ? "border-leaf/60"
                      : ""
                }`}
              />
              {isLinkValid !== null && (
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                  {isLinkValid ? (
                    <Check className="h-4 w-4 text-leaf" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-red-500" />
                  )}
                </div>
              )}
            </div>
            {isLinkValid === false && (
              <p className="text-xs text-red-500">{data.form.invalidLink}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end border-t border-line px-5 py-4">
          <button type="submit" className="app-btn-primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {data.form.reporting}
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                {data.form.send}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
