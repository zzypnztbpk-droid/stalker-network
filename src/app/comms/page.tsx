export default function CommsPage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="font-mono text-2xl text-accent mb-6">COMMS — СВЯЗЬ</h1>
      <div className="panel p-6">
        <p>Голосовые каналы отрядов (WebRTC Push-to-Talk).</p>
        <p className="mt-4 text-sm text-danger">Требует серверной инфраструктуры signaling. Не имитируется.</p>
      </div>
    </div>
  );
}
