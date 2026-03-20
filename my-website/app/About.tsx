'use client';

export default function About() {
  return (
    <div className="w-full px-6 py-20 flex flex-col items-center justify-center">
      <div className="max-w-2xl w-full text-center">
        <img
          src="/headshot.jpeg"
          alt="Jackson Trigiani"
          className="mx-auto h-56 w-56 rounded-full object-cover shadow-2xl mb-8"
        />
        <p className="text-sm font-semibold text-slate-400 mb-3">HI, I'M JACKSON</p>
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          FULL-STACK DEVELOPER
        </h1>
        <p className="text-lg text-slate-300 mb-8">
          Building performant web experiences with Next.js, React, and modern architecture.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-slate-900 transition"
          >
            VIEW MY WORK
          </a>
          <a
            href="https://github.com/jacktrigbuilds"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-slate-900 font-semibold rounded-lg hover:bg-slate-100 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
