# Ayush Pathak: Portfolio

A portfolio you can chat with. Ask about my projects, skills and experience and an AI answers from my resume.

**Live site:** https://ayushh-pathak.vercel.app

## Credit

The design and interactions are inspired by [aaabadcode.com](https://www.aaabadcode.com).

The ink theme transition is adapted from [Ink Bleed](https://github.com/codemure-official/ink-bleed-theme-changer) by Codemure, under the [MIT License](src/components/ink/LICENSE).

## Features

- Chat answers from Google Gemini, with cards for projects, skills, leadership, certifications, resume and contact
- Rate limits and input limits on the chat API, with fixed fallback answers when the AI is unavailable
- Dark and light themes, a talking avatar and a fluid cursor effect

## Built with

Next.js, React, TypeScript, Tailwind CSS, Motion, the AI SDK and [webgl-fluid](https://www.npmjs.com/package/webgl-fluid). Hosted on Vercel.

## Run it locally

    npm install
    cp .env.example .env.local   # add a Gemini API key
    npm run dev

Tests: `npm test`

## Rights

All rights reserved. The photo, avatar, resume, certificates and written content are personal and may not be reused.
