import { NextRequest, NextResponse } from "next/server";

const XAI_ENDPOINT = "https://api.x.ai/v1/chat/completions";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Expect a lead object
    const { lead } = body as { lead: Record<string, unknown> };

    if (!lead) {
      return NextResponse.json({ error: "Missing lead" }, { status: 400 });
    }

    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Server missing XAI_API_KEY" }, { status: 500 });
    }

    const prompt = `Qualify or assess the following lead and reply with a single word: VALID or INVALID.\n\nLead JSON: ${JSON.stringify(
      lead
    )}`;

    const response = await fetch(XAI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-2-latest",
        messages: [
          { role: "user", content: prompt }
        ],
        temperature: 0.1,
        max_tokens: 20
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Grok API error:", errText);
      return NextResponse.json({ error: "Grok API error" }, { status: 502 });
    }

    type XAIChatResponse = {
      choices?: Array<{
        message?: { role?: string; content?: string };
        text?: string;
      }>;
    };
    const json = (await response.json()) as XAIChatResponse;
    const text: string =
      json.choices?.[0]?.message?.content ??
      json.choices?.[0]?.text ??
      JSON.stringify(json);

    const normalized = String(text).trim().toLowerCase();
    const isValid = normalized.includes("valid") && !normalized.includes("invalid");

    // Persist result on the lead
    try {
      const { prisma } = await import("@/lib/prisma");
      await prisma.lead.update({
        where: { id: String(lead.id) },
        data: {
          qualified: isValid,
          qualificationReason: text,
        },
      });
    } catch (e) {
      console.error("Failed to persist qualification:", e);
    }

    return NextResponse.json({ result: isValid ? "VALID" : "INVALID", raw: text });
  } catch (error) {
    console.error("Error qualifying lead:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}


