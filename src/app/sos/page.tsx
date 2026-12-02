"use client";

import { useState } from "react";

export default function SosPage() {
  const [confirm, setConfirm] = useState(false);
  const [sent, setSent] = useState(false);

  const sendSOS = () => {
    const alert = {
      time: new Date().toISOString(),
      coords: "ожидание GPS",
      message: "Экстренный сигнал SCOUT",
      status: "локально зафиксирован",
    };
    const history = JSON.parse(localStorage.getItem("stalker_sos") || "[]");
    history.push(alert);
    localStorage.setItem("stalker_sos", JSON.stringify(history));
    setSent(true);
  };

  return (
    <div className="p-4 md:p-8 flex flex-col items-center justify-center min-h-[70vh]">
      <h1 className="font-mono text-3xl text-danger mb-8">SOS</h1>
      {!sent ? (
        <>
          {!confirm ? (
            <button
              className="tactical-btn bg-danger border-danger text-white text-xl px-12 py-6"
              onClick={() => setConfirm(true)}
            >
              ОТПРАВИТЬ SOS
            </button>
          ) : (
            <div className="panel p-6 text-center max-w-sm">
              <p className="mb-4">Подтвердите отправку экстренного сигнала.</p>
              <p className="text-xs text-gray-400 mb-6">Не заменяет вызов местных экстренных служб. Доставка не гарантирована.</p>
              <div className="flex gap-4">
                <button className="tactical-btn flex-1" onClick={sendSOS}>ПОДТВЕРДИТЬ</button>
                <button className="tactical-btn flex-1" onClick={() => setConfirm(false)}>ОТМЕНА</button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="panel p-6 text-center">
          <p className="text-accent font-mono">СИГНАЛ ЗАФИКСИРОВАН ЛОКАЛЬНО</p>
          <p className="text-sm mt-2 text-gray-400">Статус: ожидает серверной передачи</p>
        </div>
      )}
    </div>
  );
}
