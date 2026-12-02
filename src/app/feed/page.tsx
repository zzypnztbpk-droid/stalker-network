export default function FeedPage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="font-mono text-2xl text-accent mb-6">FEED — СООБЩЕСТВО</h1>
      <div className="panel p-6">
        <p className="text-gray-400">Лента полевых отчётов, предупреждений и экспедиций.</p>
        <p className="mt-4 text-sm">MVP: данные хранятся локально. Подключение к Supabase — следующий этап.</p>
      </div>
    </div>
  );
}
