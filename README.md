As part of my bachelor's thesis, I developed a web-based application that acts as a wrapper around OpenAI language models. The chatbot deliberately responds incorrectly to the first question about the underlying task. At the same time, by adjusting the seed and temperature, it was possible to achieve a response behavior that was as consistent as possible as a basis for reliable evaluation. The application systematically logs conversation histories, enabling the analysis of conversation interruptions and different repair strategies. 

Tech-Stack:
- Next.js
- Vercel
- Nano-DB
- OpenAI Modell 4.1 (only non-reasoning models allow adjustment of model parameters.)

The focus was on:
- Developing reliable (incorrect) responses from the chatbot
- Designing a modular system architecture
- Implementing a scalable web application
- Structured conversation logging for later evaluation
- Practical application of modern web and cloud technologies

--------------------------------------------
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
