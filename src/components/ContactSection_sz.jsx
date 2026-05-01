// src/components/ContactSection_sz.jsx
import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Send, Loader2, Phone } from "lucide-react";

const ContactSection_sz = ({ configInfo_sz }) => {
  const formRef_sz = useRef();
  const [formStatus_sz, setFormStatus_sz] = useState({
    state: "idle",
    message: "",
  });

  // WhatsApp configuration
  // Replace with your actual number (format: country code + number, no '+' or spaces)
  const whatsappNumber_sz = "917588637347";
  const whatsappMessage_sz = encodeURIComponent(
    "Hi Siddesh, I saw your portfolio and would like to connect!",
  );
  const whatsappLink_sz = `https://wa.me/${whatsappNumber_sz}?text=${whatsappMessage_sz}`;

  const handleSubmit_sz = (e) => {
    e.preventDefault();
    setFormStatus_sz({ state: "loading", message: "Sending message..." });

    // ==========================================
    // 🔴 REPLACE THESE WITH YOUR EMAILJS KEYS 🔴
    // ==========================================
    const SERVICE_ID = "service_7x9aqq4";
    const TEMPLATE_ID = "template_mqqu84m";
    const PUBLIC_KEY = "RzqLQ6iyjYN-lSmau";

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef_sz.current, PUBLIC_KEY)
      .then(
        () => {
          setFormStatus_sz({
            state: "success",
            message: "Message sent successfully! I will get back to you soon.",
          });
          e.target.reset();
          setTimeout(
            () => setFormStatus_sz({ state: "idle", message: "" }),
            5000,
          );
        },
        (error) => {
          setFormStatus_sz({
            state: "error",
            message:
              "Failed to send message. Please try WhatsApp or direct email.",
          });
          console.error(error.text);
        },
      );
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-sz_brand_light to-white rounded-3xl p-8 md:p-12 border border-blue-100 shadow-sm relative overflow-hidden scroll-mt-32"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        {/* Left Column: Info & CTAs */}
        <div>
          <h2 className="text-4xl font-extrabold text-sz_dark mb-4 tracking-tight">
            Let's Build Something.
          </h2>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed max-w-md">
            I'm currently seeking SDE Intern roles and open to freelance
            opportunities. Drop a message below, or reach out instantly via
            WhatsApp.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-4 text-gray-700 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-colors">
              <div className="p-2 bg-blue-50 text-sz_brand rounded-lg">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-0.5">
                  Email
                </p>
                <a
                  href={`mailto:${configInfo_sz.email}`}
                  className="font-bold hover:text-sz_brand transition-colors"
                >
                  {configInfo_sz.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 text-gray-700 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-blue-200 transition-colors">
              <div className="p-2 bg-blue-50 text-sz_brand rounded-lg">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-0.5">
                  Location
                </p>
                <span className="font-bold">Prayagraj, UP, India</span>
              </div>
            </div>
          </div>

          {/* WhatsApp Direct CTA */}
          <a
            href={whatsappLink_sz}
            target="_blank"
            rel="noreferrer"
            className="btn-premium w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white rounded-xl font-bold shadow-lg shadow-green-500/30 hover:bg-[#20bd5a] transition-all"
          >
            <Phone className="w-5 h-5 fill-current" />
            Chat on WhatsApp
          </a>
        </div>

        {/* Right Column: Active Form */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-xl shadow-blue-900/5 border border-gray-100">
          <h3 className="text-xl font-bold text-sz_dark mb-6">
            Send a Message
          </h3>

          <form
            ref={formRef_sz}
            onSubmit={handleSubmit_sz}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="user_name"
                className="block text-sm font-semibold text-gray-700 mb-1.5"
              >
                Full Name
              </label>
              <input
                type="text"
                name="user_name"
                id="user_name"
                required
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sz_brand/50 transition-shadow bg-gray-50 focus:bg-white"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label
                htmlFor="user_email"
                className="block text-sm font-semibold text-gray-700 mb-1.5"
              >
                Email Address
              </label>
              <input
                type="email"
                name="user_email"
                id="user_email"
                required
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sz_brand/50 transition-shadow bg-gray-50 focus:bg-white"
                placeholder="john@company.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-semibold text-gray-700 mb-1.5"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                required
                rows="4"
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-sz_brand/50 transition-shadow resize-none bg-gray-50 focus:bg-white"
                placeholder="Tell me about your project or role..."
              ></textarea>
            </div>

            {/* Status Messages */}
            {formStatus_sz.state === "success" && (
              <div className="p-3 bg-green-50 text-green-700 rounded-lg text-sm font-semibold border border-green-200">
                {formStatus_sz.message}
              </div>
            )}
            {formStatus_sz.state === "error" && (
              <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm font-semibold border border-red-200">
                {formStatus_sz.message}
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus_sz.state === "loading"}
              className="btn-premium w-full py-4 mt-2 bg-sz_dark text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-sz_brand transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {formStatus_sz.state === "loading" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection_sz;
