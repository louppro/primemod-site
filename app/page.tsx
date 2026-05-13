"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold mb-4 text-center">
        PrimeMod
      </h1>

      <p className="text-lg text-zinc-400 max-w-xl text-center mb-10">
        Le site officiel de PrimeMod. Dashboard, connexion Discord, outils staff et plus encore.
      </p>

      <div className="flex gap-4">
        <a
          href="#"
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium transition"
        >
          Dashboard
        </a>

        <a
          href="#"
          className="px-6 py-3 border border-zinc-600 hover:bg-zinc-900 rounded-lg font-medium transition"
        >
          Se connecter
        </a>
      </div>
    </main>
  );
}
