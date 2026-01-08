// app/api/chat/route.ts
import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

type Msg = { role: "user" | "assistant" | "system"; content: string };

// Neon-SQL CLient, benutzt die POSTGRES_URL aus Env
const sql = neon(process.env.POSTGRES_URL!);

export async function POST(req: Request) {
  try {
    const { messages, systemPrompt, participantId } = (await req.json()) as {
      messages: Msg[];
      systemPrompt?: string;
      participantId?: string | null;
    };

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY fehlt in den Umgebungsvariablen" },
        { status: 500 }
      );
    }

    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    // Systemprompt + Verlauf
    const payload = {
      model,
      temperature: 0.0,
      max_completion_tokens: 300,
      seed: 12345,
      top_p: 1,
      messages: [
        ...(systemPrompt
          ? [{ role: "system", content: systemPrompt } as Msg]
          : []),
        ...messages,
      ],
    };

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await r.json();

    if (!r.ok) {
      console.error("OpenAI error", data);
      return NextResponse.json(
        {
          error: "Fehler beim Aufruf.",
          details: data,
        },
        { status: 500 }
      );
    }

    const answer: string =
      data?.choices?.[0]?.message?.content ?? "(keine Antwort)";

    // Prompt + Antwort in Postgres speichern
    // ID aber notwendig
    if (participantId) {
      // letzte User-Nachricht im Verlauf
      const lastUserMsg = messages[messages.length - 1];

      const rows = await sql`
        SELECT COALESCE(MAX(prompt_index), 0) AS max_index
        FROM prompts
        WHERE participant_id = ${participantId}
      `;

      const maxIndex = Number((rows[0] as any)?.max_index ?? 0);
      const currentIndex = maxIndex + 1;

      //Änderung hier notwendig, wenn nicht nur Platzhalter gespeichert werden sollen
      const USER_PLACEHOLDER = "USER_MESSAGE_Platzhalter";
      const ASSISTANT_PLACEHOLDER = "ASSISTANT_MESSAGE_Platzhalter";

      if (lastUserMsg) {
        await sql`
          INSERT INTO prompts (participant_id, prompt_index, role, content)
          VALUES (
            ${participantId},
            ${currentIndex},
            ${lastUserMsg.role},
            ${USER_PLACEHOLDER}
          )
        `;
      }

      // KI-Antwort speichern, dabeu nur Platzhalter im content
      await sql`
        INSERT INTO prompts (participant_id, prompt_index, role, content)
        VALUES (
          ${participantId},
          ${currentIndex},
          'assistant',
          ${ASSISTANT_PLACEHOLDER}
        )
      `;
    }

    // Antwort an Frontend
    return NextResponse.json({ content: answer });
  } catch (e: any) {
    console.error("API /chat error:", e);
    return NextResponse.json(
      { error: e?.message ?? "Unbekannter Fehler in /api/chat" },
      { status: 500 }
    );
  }
}
