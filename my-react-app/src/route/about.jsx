import React from 'react';

const About = () => {
  return (
    <div className="min-h-[60vh] bg-gray-50">
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-extrabold tracking-tight">Young Novate</h1>
          <p className="mt-2 text-xl">React & Next.js Internship Program</p>
          <p className="mt-3 text-white/90">
            A hands-on path to become a job‑ready frontend engineer with React, Next.js, and Tailwind.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white border rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-semibold">About the Program</h2>
          <p className="mt-2 text-gray-700">
            Build real projects, learn best practices, and ship confidently.
          </p>
          <ul className="mt-4 grid sm:grid-cols-3 gap-3 text-gray-700 list-disc list-inside">
            <li>Modern React</li>
            <li>Next.js routing</li>
            <li>Tailwind UI</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;