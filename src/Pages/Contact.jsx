import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import {
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { FiShare2 } from "react-icons/fi";
import { FaGithubSquare } from "react-icons/fa";

import React, { useRef } from "react";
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
          console.log("SUCCESS!");
          toast.success("Message sent successfully");
          form.current.reset();
        },

        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div className="min-h-screen  bg-opacity-70 bg-black px-5 py-5  text-white  mt-[3%]">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-neutral-900 rounded-xl p-6 cursor-pointer shadow-lg flex items-start gap-4">
          <FaMapMarkerAlt className="text-orange-400 text-2xl mt-1" />
          <div>
            <h3 className="text-lg text-primary font-clash font-bold">
              I&apos;m Based In
            </h3>
            <p className="text-primary">
              Tamilnadu, India IN | Sun, Sep 28, 2025 | 08:04:15 AM (GMT+5.5)
            </p>
          </div>
        </div>

        {/* Social */}
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg flex items-start gap-4">
          <FiShare2 className="text-orange-400 text-2xl mt-1" />
          <div>
            <h3 className="text-lg text-primary font-bold cursor-pointer font-clash flex items-center gap-2">
              Social
            </h3>
            <div className="flex gap-4 mt-2 text-xl">
              <a
                href="https://www.instagram.com/67priya067/"
                className="text-primary cursor-pointer hover:text-secondary"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.linkedin.com/feed/"
                className="text-primary cursor-pointer hover:text-secondary"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://github.com/"
                className="text-primary cursor-pointer hover:text-secondary"
              >
                {" "}
                <FaGithubSquare />
              </a>
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg flex items-start gap-4 cursor-pointer">
          <FaEnvelope className="text-orange-400 text-2xl mt-1" />
          <div>
            <h3 className="text-lg font-bold text-primary font-clash">
              Email Me
            </h3>
            <p className="text-orange-300 font-clash">
              priyasangee37@gmail.com
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="bg-neutral-900 rounded-xl p-6 shadow-lg flex items-start cursor-pointer gap-4">
          <FaPhoneAlt className="text-orange-400 text-2xl mt-1" />
          <div>
            <h3 className="text-lg font-bold text-primary font-clash">
              Call Me
            </h3>
            <p className="text-orange-300">+91 9500553660</p>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="px-4 md:px-10 py-10">
        <p className="uppercase text-secondary font-clash font-bold tracking-widest mb-2 text-center md:text-left">
          Connect
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold font-clash text-primary mb-6 text-center md:text-left">
          Leave a Message
        </h2>

        <div className="flex flex-col lg:flex-row justify-between gap-10">
          {/* Left Content */}
          <div className="w-full lg:w-[600px]">
            <h2 className="text-primary font-bold text-4xl md:text-5xl  font-clash ">
              Hello 👋
            </h2>
            <p className="text-primary font-bold font-clash mt-3  ">
              Thanks for stopping by.
            </p>
            <p className="text-primary font-bold text-base md:text-lg mt-3 font-clash ">
              Curious about my work? 💡 Have questions about something you saw
              in my portfolio? 🖼️ I'm always happy to chat 💬
            </p>
            <p className="text-primary font-bold text-base md:text-lg mt-3 font-clash  ">
              Whether you're just browsing 👀, looking for inspiration ✨, or
              thinking about how we might collaborate 🤝 feel free to reach out.
            </p>
            <p className="text-primary font-bold text-base md:text-lg mt-3 font-clash">
              I’d love to hear your thoughts 💭, answer your questions ❓, or
              just connect and exchange ideas 🔄
            </p>
            <p className="text-primary font-bold text-base md:text-lg mt-3 font-clash">
              Drop me a message anytime 📩 — I’m all ears 🧏‍♂️
            </p>
          </div>

          {/* Right Form */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
          >
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              className="bg-neutral-900 text-white p-4 rounded-lg  font-clash outline-none focus:ring-2 focus:ring-orange-400 w-full"
              required
            />
            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              className="bg-neutral-900 text-white p-4 rounded-lg font-clash outline-none focus:ring-2 focus:ring-orange-400 w-full"
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="bg-neutral-900 text-white p-4 rounded-lg font-clash outline-none focus:ring-2 focus:ring-orange-400 col-span-1 md:col-span-2 w-full"
              required
            />
            <textarea
              name="message"
              placeholder="Message"
              rows="5"
              className="bg-neutral-900 text-white p-4 rounded-lg font-clash outline-none focus:ring-2 focus:ring-orange-400 col-span-1 md:col-span-2 w-full"
              required
            ></textarea>
            <button
              type="submit"
              className="col-span-1 md:col-span-2 bg-orange-500 font-clash hover:bg-orange-600 text-black font-bold py-3 rounded-lg transition w-full"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
