import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Send, Loader2, FileSpreadsheet, AlertCircle } from "lucide-react";
import { profile } from "../data/resumeData";

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle | sending | sheet_saved | mailto | error
  const [errorMessage, setErrorMessage] = useState("");

  const sheetUrl = (profile.googleSheetUrl || "").trim();
  const isAppsScriptExecUrl = /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec/.test(sheetUrl);
  const hasSheetUrl = isAppsScriptExecUrl;

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!isAppsScriptExecUrl) {
      setSubmitStatus("error");
      setErrorMessage(
        sheetUrl.includes("docs.google.com/spreadsheets")
          ? "You pasted the Google Sheet /edit link in .env. Please deploy google-apps-script/Code.gs as a Web App and paste the https://script.google.com/macros/s/.../exec URL instead."
          : "Google Sheet Web App URL (/exec) is not configured in .env yet."
      );
      return;
    }

    setSubmitStatus("sending");
    try {
      const body = new URLSearchParams({
        name: formState.name.trim(),
        email: formState.email.trim(),
        message: formState.message.trim(),
        source: "Katakam Prasad Portfolio",
      });

      await fetch(profile.googleSheetUrl.trim(), {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: body.toString(),
      });

      setSubmitStatus("sheet_saved");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch {
      setSubmitStatus("error");
      setErrorMessage("Could not reach the Google Sheet endpoint. Please check your Web App URL and try again.");
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-22 lg:py-28">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl sm:rounded-[2rem] bg-[#141413] text-[#F5F2EB] p-6 sm:p-10 lg:p-14 border border-white/10 shadow-2xl relative overflow-hidden"
        >
          {/* Ambient glow inside dark card (pure radial gradients, zero blur pass) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(217, 93, 57, 0.22) 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(43, 91, 80, 0.22) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info */}
            <div className="lg:col-span-6">
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[#E8724E] font-semibold">
                06 / Get In Touch
              </div>
              <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Let&apos;s design &amp; build{" "}
                <span className="text-editorial-accent">
                  something remarkable.
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#C5C1B7] leading-relaxed max-w-md">
                Open to UI/UX Designer (Figma) and React.js Front-End Developer roles, freelance product design, and AI-assisted web application projects.
              </p>

              <div className="mt-7 sm:mt-8 space-y-3.5">
                {/* Email */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white/5 border border-white/10 p-4 hover:border-[#E8724E]/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#E8724E]/15 text-[#E8724E] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8C887E]">
                        Email
                      </div>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-sm sm:text-base font-medium text-white hover:text-[#E8724E] transition-colors break-all sm:truncate block"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyValue("email", profile.email)}
                    aria-label="Copy email address"
                    className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono-tech flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4E9A88]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white/5 border border-white/10 p-4 hover:border-[#E8724E]/50 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#4E9A88]/15 text-[#4E9A88] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8C887E]">
                        Phone
                      </div>
                      <a
                        href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                        className="text-sm sm:text-base font-medium text-white hover:text-[#4E9A88] transition-colors"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyValue("phone", profile.phone)}
                    aria-label="Copy phone number"
                    className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-mono-tech flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4E9A88]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-4">
                  <span className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#8C887E]">
                      Location
                    </div>
                    <div className="text-sm sm:text-base font-medium text-white">
                      {profile.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Message Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-6 rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-lg font-bold text-white">Send a Quick Message</div>
                <span
                  className={`inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                    hasSheetUrl
                      ? "bg-[#3AB399]/15 text-[#4E9A88] border-[#3AB399]/30"
                      : "bg-white/5 text-[#C5C1B7] border-white/15"
                  }`}
                >
                  <FileSpreadsheet className="w-3 h-3" />
                  {hasSheetUrl ? "Google Sheet Synced" : "Sheet URL Needed"}
                </span>
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8C887E] mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Hiring Manager / Product Lead"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#E8724E] transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8C887E] mb-1.5">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#E8724E] transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#8C887E] mb-1.5">
                  Project or Role Details
                </label>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about the UI/UX or React.js opportunity..."
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#E8724E] transition-colors resize-none"
                />
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={submitStatus === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E8724E] hover:bg-[#d95d39] disabled:opacity-65 text-white font-semibold text-sm py-3.5 px-6 transition-colors cursor-pointer shadow-lg"
              >
                {submitStatus === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Saving to Google Sheet...
                  </>
                ) : submitStatus === "sheet_saved" ? (
                  <>
                    <Check className="w-4 h-4" /> Saved to Google Sheet!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </motion.button>

              {submitStatus === "error" && (
                <div className="flex items-start gap-2 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs text-red-300">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
