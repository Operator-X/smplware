"use client";

import React, { useState, useRef } from "react";
import Input from "../ui/Input";
import TextArea from "../ui/TextArea";
import Button from "../ui/Button";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Check validity of all required fields before proceeding
    const isValid = formRef.current.checkValidity();
    if (!isValid) {
      // Force trigger :user-invalid state on all invalid fields
      formRef.current.querySelectorAll("input, textarea").forEach((field) => {
        const input = field as HTMLInputElement | HTMLTextAreaElement;
        if (!input.checkValidity()) {
          input.setAttribute("aria-invalid", "true");
        }
      });
      return;
    }

    setIsLoading(true);

    // Simulate database write / mail API request
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-20 bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Office / Info */}
          <div className="lg:col-span-5 space-y-8 scroll-reveal">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-indigo-500/10 text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase w-fit">
                <span>Contact Info</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Partner with us to scale your system nodes.
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Have a challenging migration project or legacy bottleneck? Reach out to schedule a consultation with our technology architecture specialists.
              </p>
            </div>

            {/* Practical Contact Points */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-lg text-indigo-600 dark:text-indigo-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Email Address</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">engineering@smplware.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-lg text-indigo-600 dark:text-indigo-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25gC4.5 4.87 9 1.5 12 1.5s7.5 3.37 7.5 9z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Engineering HQ</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">100 Tech Corridor, Suite 400, San Francisco, CA</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-lg text-indigo-600 dark:text-indigo-400">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Consulting Slates</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Response guaranteed in &lt;1 business day.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Form */}
          <div className="lg:col-span-7 scroll-reveal">
            <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
              {formSubmitted ? (
                /* Success Layout */
                <div className="flex flex-col items-center text-center py-10 space-y-6 animate-fade-in">
                  <div className="h-16 w-16 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 flex items-center justify-center shadow-sm">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Consultation Initiated!</h3>
                    <p className="text-slate-500 dark:text-slate-400 max-w-sm">
                      Thank you for contacting SMPLware. An enterprise system architect will review your inquiry and reach out shortly.
                    </p>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                /* Interactive Form Layout */
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                    Request Architecture Consultation
                  </h3>

                  <Input
                    label="Full Name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Jane Doe"
                    errorText="Please enter your full name."
                  />

                  <Input
                    label="Corporate Email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="jane@company.com"
                    errorText="Please enter a valid corporate email address."
                  />

                  <TextArea
                    label="Project Scope / System Goals"
                    name="message"
                    required
                    maxLength={1000}
                    placeholder="Outline your tech stack details, request metrics, or legacy pain points..."
                    errorText="Please describe your project scope or engineering needs."
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full relative shadow-md"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center space-x-2">
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Synchronising logs...</span>
                      </span>
                    ) : (
                      "Submit Consultation Request"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
