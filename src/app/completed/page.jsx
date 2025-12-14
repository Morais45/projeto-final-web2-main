"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CompletedEventsPage() {
  const [completedEvents, setCompletedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompletedEvents();
  }, []);

  async function loadCompletedEvents() {
    try {
      const res = await fetch("/api/completed-events");
      const data = await res.json();
      setCompletedEvents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Erro ao carregar eventos concluídos:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1 className="title">Compromissos Concluídos</h1>

      <div className="controls">
        <Link href="/events">
          <button className="btn btn-indigo">
            ← Voltar para lista de compromissos
          </button>
        </Link>
      </div>

      {loading ? (
        <p>Carregando...</p>
      ) : completedEvents.length === 0 ? (
        <p>Nenhum compromisso concluído ainda.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Data</th>
              <th>Hora</th>
              <th>Concluído em</th>
            </tr>
          </thead>
          <tbody>
            {completedEvents.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{new Date(event.date).toLocaleDateString("pt-BR")}</td>
                <td>{event.time}</td>
                <td>{new Date(event.completed_at).toLocaleString("pt-BR")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
