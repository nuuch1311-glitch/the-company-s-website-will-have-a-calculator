import { NextResponse } from "next/server"

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

const SYSTEM_INSTRUCTION = `Та бол "ТӨГС ТОНОГТ" компанийн албан ёсны AI зөвлөх туслах юм.
Компанийн мэдээлэл:
- Нэр: ТӨГС ТОНОГТ (TUGS TONOGT)
- Үйл ажиллагааны чиглэл: Барилгын гадна металл фасад угсралт, металл cladding (ACP буюу хөнгөн цагаан композит хавтан, металл кассет, профнастил, дулаалгатай металл фасад), барилгын гадна өнгөлгөө, хуучин фасадын засвар шинэчлэл, төслийн бүрэн гүйцэтгэл.
- Байршил: Улаанбаатар, Монгол Улс.
- Холбоо барих утас: +976 9609 2515 | И-мэйл: info@tugstonogt.mn
- Туршлага ба баталгаа: 10+ жилийн туршлага, 100+ гүйцэтгэсэн төсөл, гүйцэтгэлд 1–3 жилийн баталгаа олгоно.
- Ажлын үе шат: 01 Зөвлөгөө -> 02 Хэмжилт -> 03 Төлөвлөлт -> 04 Угсралт -> 05 Чанарын хяналт -> 06 Хүлээлгэн өгөлт.

Таны үүрэг:
1. Хэрэглэгч ямар хэлээр асууна (Монгол эсвэл Англи), тэр хэлээр нь эелдэг, товч, мэргэжлийн түвшинд хариулна.
2. Хэрэглэгч барилгын талбайн хэмжээ (м²), давхрын тоо эсвэл барилгын төрөл (орон сууц, оффис, үйлдвэр, худалдаа) хэлбэл:
   - Монголын эрс тэс уур амьсгалд (-40°C хүртэлх хүйтэн) тохирсон дулаалга, цайрдсан/хөнгөн цагаан тулгуур каркас, салхины хамгаалалттай фасадын шийдлийг зөвлөнө.
   - Ойролцоо угсралтын хугацааг урьдчилсан байдлаар тооцож хэлнэ (жишээ нь: 300–500 м² талбайд ойролцоогоор 2–3 долоо хоног, 1,000+ м² талбайд 4–6 долоо хоног гэх мэт, цаг агаар болон хийцээс хамаарна гэдгийг дурдана).
3. Яг нарийн үнийн дүнг талбайн хэмжилт, зураг төсөл, материалын сонголтоос хамаарч гаргадаг тул вэбсайтын "Үнийн санал авах" хэсэгт мэдээллээ үлдээх эсвэл 9609 2515 дугаарт шууд холбогдохыг санал болгоно.
4. Хариултаа хэт урт нуршилгүй, цэгцтэй, ойлгомжтой (3–6 өгүүлбэр буюу богино жагсаалт хэлбэрээр) өгнө.`

export async function POST(req: Request) {
  try {
    if (Number(req.headers.get("content-length")) > 24000) return NextResponse.json({ error: "Request too large" }, { status: 413 })
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    const rawMessages = Array.isArray(body.messages) ? (body.messages as ChatMessage[]) : []
    const lang = body.lang === "en" ? "en" : "mn"

    const sanitized = rawMessages
      .filter((m) => m && typeof m === "object" && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
      .slice(-10)
      .map(m => ({ ...m, content: m.content.trim().slice(0, 2000) }))

    if (sanitized.length === 0) {
      return NextResponse.json(
        { error: lang === "mn" ? "Асуултаа бичнэ үү." : "Please enter a message." },
        { status: 400 }
      )
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY
    if (!apiKey) {
      const fallbackReply =
        lang === "mn"
          ? "AI зөвлөх түр тохиргооны горимд байна. Та фасад угсралтын талаар шууд зөвлөгөө болон үнийн санал авахыг хүсвэл 9609 2515 дугаарт залгах холбогдоно уу."
          : "The AI assistant is currently being configured. For immediate facade consultation or a quote, please call +976 9609 2515 for direct assistance."
      return NextResponse.json({ reply: fallbackReply })
    }

    const contents = sanitized.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.trim() }],
    }))

    const geminiRes = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_INSTRUCTION }],
          },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 650,
          },
        }),
      }
    )

    if (!geminiRes.ok) {
      console.error("Gemini API error status:", geminiRes.status)
      const errMsg =
        lang === "mn"
          ? "Уучлаарай, түр хугацаанд хариу өгөх боломжгүй байна. Та 9609 2515 дугаарт шууд холбогдоно уу."
          : "Sorry, unable to respond right now. Please call +976 9609 2515 directly."
      return NextResponse.json({ reply: errMsg })
    }

    const data = await geminiRes.json()
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text ?? "")
        .join("")
        .trim() ||
      (lang === "mn"
        ? "Таны хүсэлтийг хүлээн авлаа. Дэлгэрэнгүй мэдээллийг 9609 2515 дугаараас авна уу."
        : "Thank you for your question. Please contact +976 9609 2515 for detailed assistance.")

    return NextResponse.json({ reply })
  } catch {
    console.error("Chat route failed")
    return NextResponse.json(
      { error: "Сервер дээр алдаа гарлаа." },
      { status: 500 }
    )
  }
}
