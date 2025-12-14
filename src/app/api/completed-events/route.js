import { getCompletedEvents, completeEvent } from "../../../database";

export async function GET() {
  try {
    const completedEvents = await getCompletedEvents();
    return Response.json(completedEvents, { status: 200 });
  } catch (error) {
    console.error("Erro GET /api/completed-events:", error);
    return Response.json(
      { error: "Erro ao buscar compromissos concluídos: " + error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { eventId } = await request.json();

    if (!eventId) {
      return Response.json(
        { error: "ID é obrigatório" },
        { status: 400 }
      );
    }

    const completedEvent = await completeEvent(eventId);
    return Response.json(completedEvent, { status: 201 });
  } catch (error) {
    console.error("Erro POST /api/completed-events:", error);
    return Response.json(
      { error: "Erro ao completar compromisso: " + error.message },
      { status: 500 }
    );
  }
}
