export default function BasePage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="font-mono text-2xl text-accent mb-6">BASE — БАЗА</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {["Склад припасов", "Мастерская", "Медицинский пункт", "Радиорубка", "Жилой модуль", "Карта разведки"].map((m) => (
          <div key={m} className="panel p-4">
            <h3 className="font-mono text-accent">{m}</h3>
            <p className="text-sm text-gray-400 mt-2">Уровень 1</p>
          </div>
        ))}
      </div>
    </div>
  );
}
