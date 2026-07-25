export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          My First OpenCode App
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl">
          Build something amazing with Next.js, TypeScript, and Tailwind CSS.
          Start your journey today.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-gray-900 shadow-lg transition-all hover:bg-gray-100 hover:shadow-xl"
          >
            Get Started
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center rounded-full border border-gray-500 px-8 py-3.5 text-sm font-semibold text-gray-300 transition-all hover:border-gray-300 hover:text-white"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
