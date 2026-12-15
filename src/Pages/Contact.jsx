
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import {
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { FiShare2 } from "react-icons/fi";
import { FaGithubSquare } from "react-icons/fa";

import { useRef } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_qheeaof", "template_qjd8gtl", form.current, {
        publicKey: "o_PaAzMlIAa-2D7Ir",
      })
      .then(
        () => {
          toast.success("Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.log("FAILED...", error.text);
          toast.error("Unable to send message. Please try again.");
        }
      );
  };

  // Open Gmail compose window
  const email = "priyasangee37@gmail.com";

  const openGmail = () => {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="w-full bg-opacity-70 bg-black px-5 py-5 text-white mt-[3%]">

      {/* Heading */}
      <div className="flex gap-5 text-primary mb-8 text-2xl font-clash font-bold">
        <h1 className="text-4xl font-bold mb-2 text-primary font-clash">
          Priya
        </h1>
        <span className="underline decoration-secondary text-transparent select-none">
          hello world
        </span>
      </div>

      <h2 className="text-3xl font-clash font-extrabold mb-8 text-primary">
        CONTACT ME
      </h2>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">

        {/* Location */}
        <div className="bg-neutral-900 rounded-xl p-6 cursor-pointer shadow-lg flex items-start gap-4">
          <FaMapMarkerAlt className="text-secondary text-2xl mt-1 shrink-0" />
          <div>
            <h3 className="text-lg text-secondary font-clash font-bold">
              I'm Based In
            </h3>
            <p className="text-primary">
              Tamil Nadu, India
            </p>
          </div>
        </div>

        {/* Social */}
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg flex items-start gap-4">
          <FiShare2 className="text-secondary text-2xl mt-1 shrink-0" />

          <div>
            <h3 className="text-lg text-secondary font-bold font-clash flex items-center gap-2">
              Social
            </h3>

            <div className="flex gap-4 mt-3 text-xl">

              <a
                href="https://www.instagram.com/67priya067/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-primary hover:text-secondary transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.linkedin.com/in/priya-gangadhran-9b641b3b3"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-primary hover:text-secondary transition"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://github.com/gpriya67"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-primary hover:text-secondary transition"
              >
                <FaGithubSquare />
              </a>

            </div>
          </div>
        </div>

        {/* Email */}
        <div
          onClick={openGmail}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter") openGmail();
          }}
          className="bg-neutral-900 rounded-xl p-6 shadow-lg flex items-start gap-4 cursor-pointer hover:bg-neutral-800 transition"
        >
          <FaEnvelope className="text-secondary text-2xl mt-1 shrink-0" />

          <div>
            <h3 className="text-lg font-bold text-secondary font-clash">
              Email Me
            </h3>

            <p className="text-primary font-clash break-all hover:text-secondary transition">
              {email}
            </p>
            <span className="text-gray-400 text-xs">
              Click to send me an email
            </span>
          </div>
        </div>

        {/* Phone */}
        <a
          href="tel:+919500553660"
          className="bg-neutral-900 rounded-xl p-6 shadow-lg flex items-start gap-4 cursor-pointer hover:bg-neutral-800 transition"
        >
          <FaPhoneAlt className="text-secondary text-2xl mt-1 shrink-0" />

          <div>
            <h3 className="text-lg font-bold text-secondary font-clash">
              Call Me
            </h3>

            <p className="text-primary">
              +91 9500553660
            </p>
            <span className="text-gray-400 text-xs">
              Available for professional opportunities
            </span>
          </div>
        </a>

      </div>

      {/* Contact Form */}
     
<div className="relative px-4 md:px-8 lg:px-10 py-12 md:py-16 overflow-hidden">

  {/* Background Decorations */}
  <div className="absolute top-10 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
  <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

  {/* Section Heading */}
  <div className="relative mb-12 text-center md:text-left">

    <p className="uppercase text-secondary font-clash font-bold tracking-[5px] mb-3 text-sm">
      Get In Touch
    </p>

    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-clash text-primary">
      Let's Work <span className="text-secondary">Together.</span>
    </h2>

    <p className="text-primary/70 font-clash mt-4 max-w-xl text-sm md:text-base">
      Have a project idea, job opportunity, or just want to connect?
      I'd love to hear from you!
    </p>

    <div className="w-20 h-1 bg-secondary rounded-full mt-5 mx-auto md:mx-0" />

  </div>

  {/* Main Content */}
  <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

    {/* LEFT CONTENT */}
    <div className="bg-neutral-900/80 border border-white/10 rounded-3xl p-6 md:p-9 shadow-xl hover:border-secondary/40 transition duration-500">

      {/* Available Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 mb-7">
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        <span className="text-green-400 text-xs md:text-sm font-semibold font-clash">
          Open to Opportunities
        </span>
      </div>

      <h2 className="text-primary font-bold text-4xl md:text-5xl font-clash">
        Hello <span className="text-secondary">👋</span>
      </h2>

      <p className="text-secondary font-bold font-clash mt-4 text-lg">
        Thanks for visiting my portfolio!
      </p>

      <p className="text-primary/80 font-clash text-base md:text-lg mt-5 leading-relaxed">
        I'm Priya, a passionate Full Stack Developer and
        B.Sc. Computer Science graduate, interested in
        building responsive and user-friendly web applications. 💻
      </p>

      <p className="text-primary/80 font-clash text-base md:text-lg mt-4 leading-relaxed">
        I have practical knowledge of HTML, CSS, JavaScript,
        React.js, Tailwind CSS, Node.js, Express.js, and MongoDB. 🚀
      </p>

      <p className="text-primary/80 font-clash text-base md:text-lg mt-4 leading-relaxed">
        I developed FoodWise, a full-stack PG meal management
        application with Admin and Student functionalities,
        focusing on meal booking and food waste reduction. 🍽️
      </p>

      <p className="text-primary/80 font-clash text-base md:text-lg mt-4 leading-relaxed">
        I'm currently looking for an opportunity as a
        Full Stack Developer where I can apply my skills,
        learn new technologies, and grow as a developer. 🌱
      </p>

      <p className="text-primary/80 font-clash text-base md:text-lg mt-4 leading-relaxed">
        Have an opportunity or want to collaborate on a project?
        Feel free to reach out. I'd love to connect with you! 🤝
      </p>

      {/* Bottom Highlight */}
      <div className="mt-8 pt-6 border-t border-white/10">

        <p className="text-secondary font-clash font-semibold text-sm mb-3">
          MY INTERESTS
        </p>

        <div className="flex flex-wrap gap-2">

          {["Frontend Development", "Backend Development", "REST APIs", "Full Stack Development"].map((item, index) => (
            <span
              key={index}
              className="px-3 py-2 rounded-lg text-xs md:text-sm font-clash text-primary bg-white/5 border border-white/10 hover:border-secondary hover:text-secondary transition duration-300"
            >
              {item}
            </span>
          ))}

        </div>
      </div>

    </div>

    {/* RIGHT CONTACT FORM */}
    <div className="bg-neutral-900/80 border border-white/10 rounded-3xl p-6 md:p-9 shadow-xl hover:border-secondary/40 transition duration-500">

      <div className="mb-8">

        <p className="text-secondary font-clash font-bold uppercase tracking-[4px] text-xs mb-3">
          Contact Form
        </p>

        <h2 className="text-2xl md:text-3xl font-extrabold font-clash text-primary">
          Leave a Message
        </h2>

        <p className="text-primary/60 font-clash text-sm mt-3">
          Fill out the form below and I'll get back to you soon.
        </p>

      </div>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >

        {/* Name */}
        <div className="flex flex-col gap-2">
          <label className="text-primary font-clash text-sm font-semibold">
            Your Name
          </label>

          <input
            type="text"
            name="from_name"
            placeholder="Enter your name"
            className="bg-black/40 border border-white/10 text-white p-4 rounded-xl font-clash outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition w-full placeholder:text-gray-500"
            required
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="text-primary font-clash text-sm font-semibold">
            Your Email
          </label>

          <input
            type="email"
            name="from_email"
            placeholder="Enter your email"
            className="bg-black/40 border border-white/10 text-white p-4 rounded-xl font-clash outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition w-full placeholder:text-gray-500"
            required
          />
        </div>

        {/* Subject */}
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-primary font-clash text-sm font-semibold">
            Subject
          </label>

          <input
            type="text"
            name="subject"
            placeholder="Enter message subject"
            className="bg-black/40 border border-white/10 text-white p-4 rounded-xl font-clash outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition w-full placeholder:text-gray-500"
            required
          />
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2 md:col-span-2">
          <label className="text-primary font-clash text-sm font-semibold">
            Your Message
          </label>

          <textarea
            name="message"
            placeholder="Write your message here..."
            rows="6"
            className="bg-black/40 border border-white/10 text-white p-4 rounded-xl font-clash outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition w-full placeholder:text-gray-500 resize-none"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="md:col-span-2 w-full bg-secondary text-black font-clash font-bold py-4 rounded-xl hover:bg-orange-600 hover:text-white hover:shadow-[0_0_25px_rgba(249,115,22,0.3)] transition duration-300 flex items-center justify-center gap-3 group"
        >
          Send Message

          <span className="text-xl group-hover:translate-x-2 transition duration-300">
            →
          </span>
        </button>

      </form>

      {/* Form Footer */}
      <div className="mt-7 pt-5 border-t border-white/10 text-center">

        <p className="text-gray-400 text-xs md:text-sm font-clash">
          Thank you for your time! Looking forward to connecting with you. 💛
        </p>

      </div>

    </div>

  </div>
</div>

    </div>
  );
};

export default Contact;
