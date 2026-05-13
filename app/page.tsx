"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white flex flex-col items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
          PrimeMod
        </h1>

        <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-12">
          Le site officiel de PrimeMod. Accédez au dashboard, connectez-vous via Discord,
          et gérez vos outils staff avec une interface moderne et rapide.
        </p>

        <div className="flex gap-6 justify-center">
          <a
            href="#"
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold transition shadow-lg hover:shadow-indigo-700/40"
          >
            Dashboard
          </a>

          <a
            href="#"
            className="px-8 py-3 border border-zinc-600 hover:bg-zinc-800 rounded-xl font-semibold transition"
          >
            Se connecter
          </a>
        </div>
      </div>
    </main>
  );
}
