import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "Texto é obrigatório" }, { status: 400 })
    }

    // Substitua pela URL do seu webhook do n8n
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL || "https://seu-n8n-webhook-url.com/webhook/seu-id"

    const response = await fetch(n8nWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        timestamp: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error("Falha ao enviar para n8n")
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Erro ao enviar para n8n:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
