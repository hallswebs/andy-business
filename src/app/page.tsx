export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <main className="text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Andy&apos;s Business
        </h1>
        <p className="text-xl md:text-2xl text-purple-200 mb-8 max-w-2xl mx-auto">
          Welcome to the future. Built with the power of AI.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#"
            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
          >
            Get Started
          </a>
          <a
            href="#"
            className="px-8 py-4 border-2 border-purple-400 text-purple-200 hover:bg-purple-400/20 font-semibold rounded-full transition-all duration-300"
          >
            Learn More
          </a>
        </div>
      </main>
    </div>
  );
}
