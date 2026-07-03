import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { HiOutlinePaperAirplane, HiOutlineCheckCircle } from "react-icons/hi";
import SectionHeading from "../components/SectionHeading";

// Replace these with your own EmailJS credentials: https://www.emailjs.com/docs/
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative section-container justify-center">
      <SectionHeading eyebrow="Contact" title="Let's build something great" />
      <div className="w-64 mx-auto mt-8">
        <button
          type="button"
          onClick={() =>
            window.open("https://www.linkedin.com/in/yasiralisarki", "_blank")
          }
          className="btn-primary w-full justify-center"
        >
          LinkedIn
        </button>
      </div>
    </section>
  );
}
