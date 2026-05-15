import React from "react";
import SectionTitle from "./SectionTitle";
import { personalInfo } from "../data/portfolioData";
import { motion } from "framer-motion";
import { FaEnvelope, FaInstagram, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-32 bg-secondary-bg flex items-center justify-center text-center relative overflow-hidden"
    >
      {/* Glowing circle behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent-1/5 rounded-full blur-[100px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="container mx-auto px-6 max-w-2xl relative z-10"
      >
        <p className="text-accent-1 font-mono mb-4 text-lg">What's Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
          Get In Touch
        </h2>
        <p className="text-text-secondary text-lg mb-10 leading-relaxed">
          I am currently looking for new opportunities and my inbox is always
          open. Whether you have a question or just want to say hi, I'll try my
          best to get back to you!
        </p>

        <div className="flex items-center justify-center gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-accent-1 text-accent-1 font-bold rounded-md hover:bg-accent-1/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-accent-1/20"
          >
            <FaEnvelope size={16} />
            <span>Email</span>
          </a>

          <a
            href="https://www.instagram.com/sujith_varma02/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-accent-1 text-accent-1 font-bold rounded-md hover:bg-accent-1/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-accent-1/20"
          >
            <FaInstagram size={16} />
            <span>Instagram</span>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-accent-1 text-accent-1 font-bold rounded-md hover:bg-accent-1/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-accent-1/20"
          >
            <FaLinkedin size={16} />
            <span>LinkedIn</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
