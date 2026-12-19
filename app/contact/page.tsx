import React from 'react';
import { FaArrowRight, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <main className="min-h-screen bg-[#fafaff] px-6 pt-28 pb-20 text-gray-800">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-12 text-center">

          <h1 className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Let's{' '}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Talk
            </span>
          </h1>

          <p className="mx-auto max-w-xl leading-relaxed text-gray-500">
            Have a project, opportunity or question?
            I'd love to hear from you. Feel free to send me a message.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid gap-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-blue-100/40 md:grid-cols-2 md:p-10">

          {/* Contact Information */}
          <div className="flex flex-col justify-center">

            <h2 className="mb-4 text-2xl font-bold text-gray-800">
              Let's Connect
            </h2>

            <p className="mb-8 leading-relaxed text-gray-500">
              I'm always open to discussing new projects,
              creative ideas and opportunities to grow.
            </p>

            <div className="flex items-center gap-4 rounded-xl border border-gray-100 bg-[#fafaff] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/50">

              <div className="rounded-xl bg-linear-to-br from-blue-600 to-purple-600 p-4 text-xl text-white shadow-lg shadow-blue-200">
                <FaEnvelope />
              </div>

              <div>
                <p className="mb-1 text-sm font-medium text-gray-400">
                  Email Address
                </p>

                <a
                  href="mailto:bonface248gekara@gmail.com"
                  className="break-all font-semibold text-gray-700 transition hover:text-blue-600"
                >
                  bonface248gekara@gmail.com
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form action="#" className="space-y-5">

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Your Name
              </label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                required
                className="w-full rounded-xl border border-gray-200 bg-[#fafaff] px-4 py-3 text-gray-800 outline-none transition duration-300 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Your Email
              </label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-gray-200 bg-[#fafaff] px-4 py-3 text-gray-800 outline-none transition duration-300 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                required
                className="w-full resize-none rounded-xl border border-gray-200 bg-[#fafaff] px-4 py-3 text-gray-800 outline-none transition duration-300 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-200 active:scale-[0.98]"
            >
              Send Message <FaArrowRight />
            </button>

          </form>
        </div>
      </div>
    </main>
  );
}
