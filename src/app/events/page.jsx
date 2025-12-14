"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  async function loadEvents() {
    const res = await fetch("/api/events");
    const data = await res.json();
    setEvents(Array.isArray(data) ? data : []);
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !date) {
      alert("Preencha título e data!");
      return;
    }
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, date: date.split("T")[0], time: date.split("T")[1] || "00:00" }),
    });
    if (res.ok) {
      await loadEvents();
      setTitle("");
      setDate("");
    } else {
      alert("Erro ao criar compromisso");
    }
  }

  async function completeEvent(eventId) {
    const res = await fetch("/api/completed-events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ eventId }),
    });

    if (res.ok) {
      loadEvents();
    } else {
      alert("Erro ao concluir evento!");
    }
  }

  async function deleteEvent(eventId) {
    if (!confirm("Tem certeza que deseja excluir este compromisso?")) {
      return;
    }

    const res = await fetch(`/api/events?id=${eventId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      loadEvents();
    } else {
      alert("Erro ao excluir compromisso!");
    }
  }

  return (
    <div className="container">
      <h1 className="title">Agenda de Compromissos</h1>

      <div className="controls">
        <Link href="/completed">
          <button className="btn btn-indigo">
            Ver Concluídos
          </button>
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="controls">
        <input
          className="input"
          placeholder="Título do compromisso"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="input"
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button type="submit" className="btn btn-primary">
          Criar
        </button>
      </form>

      <hr className="hr" />

      <div>
        <h2>Compromissos cadastrados:</h2>
      </div>
      {events.length === 0 ? (
        <p>Nenhum compromisso cadastrado.</p>
      ) : (
        <ul className="list">
          {events.map((event) => (
            <li key={event.id} className="list-item">
              <div className="card">
                <div>
                  <strong className="item-title">{event.title}</strong>
                  <span className="muted">{formatDate(event.date)}</span>
                </div>
                <div className="card-actions">
                  <button
                    onClick={() => completeEvent(event.id)}
                    className="btn btn-green"
                  >
                    Concluir
                  </button>
                  <button
                    onClick={() => deleteEvent(event.id)}
                    className="btn btn-red"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
