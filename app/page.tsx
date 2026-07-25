export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
  <nav className="absolute top-0 left-0 w-full flex justify-between items-center p-6">
  <h1 className="text-yellow-400 text-2xl font-bold">D7 ⚽</h1>
  <div className="space-x-6">
    <a href="#" className="hover:text-yellow-400">Home</a>
    <a href="#" className="hover:text-yellow-400">Predictions</a>
    <a href="#" className="hover:text-yellow-400">Results</a>
    <a href="#" className="hover:text-yellow-400">VIP</a>
  </div>
</nav>
      <div className="text-center">
        <h1 className="text-6xl font-bold text-yellow-400">
          D7 Predictions ⚽
        </h1>

        <p className="mt-4 text-xl">
          Smart Predictions. Better Results.
        </p>

        <button className="mt-8 bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-400">
          View Today's Predictions
        </button>
      </div>
    </main>
  );
}