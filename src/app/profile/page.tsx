export default function ProfilePage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="font-mono text-2xl text-accent mb-6">PROFILE — SCOUT</h1>
      <div className="panel p-6 max-w-md">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-graphite rounded flex items-center justify-center text-2xl">👤</div>
          <div>
            <div className="font-mono text-xl">SCOUT-001</div>
            <div className="text-sm text-gray-400">Уровень 1 • Опыт 0</div>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div>Экспедиции: 0</div>
          <div>Найдено объектов: 0</div>
          <div>Репутация: Нейтральная</div>
          <div>Отряд: —</div>
        </div>
      </div>
    </div>
  );
}
