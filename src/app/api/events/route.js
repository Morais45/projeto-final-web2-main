import { getEvents, createEvent, deleteEvent } from "../../../database";

export async function GET() {
  try {
    const events = await getEvents();
    return Response.json(events, { status: 200 });
  } catch (error) {
    console.error("Erro GET /api/events:", error);
    return Response.json(
      { error: "Erro ao buscar compromissos: " + error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { title, date, time } = await request.json();

    if (!title || !date) {
      return Response.json(
        { error: "Título e data são obrigatórios" },
        { status: 400 }
      );
    }

    const newEvent = await createEvent({ title, date, time: time || "00:00" });
    return Response.json(newEvent, { status: 201 });
  } catch (error) {
    console.error("Erro POST /api/events:", error);
    return Response.json(
      { error: "Erro ao criar compromisso: " + error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const eventId = searchParams.get("id");

    if (!eventId) {
      return Response.json(
        { error: "ID do compromisso é obrigatório" },
        { status: 400 }
      );
    }

    const deletedEvent = await deleteEvent(eventId);
    if (!deletedEvent) {
      return Response.json(
        { error: "Compromisso não encontrado" },
        { status: 404 }
      );
    }

    return Response.json({ message: "Evento excluído com sucesso" }, { status: 200 });
  } catch (error) {
    console.error("Erro DELETE /api/events:", error);
    return Response.json(
      { error: "Erro ao excluir compromisso: " + error.message },
      { status: 500 }
    );
  }
}
