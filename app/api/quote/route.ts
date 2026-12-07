import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    if (Number(req.headers.get("content-length")) > 24000) return NextResponse.json({ error: "Request too large" }, { status: 413 })
    const body = await req.json().catch(() => null)
    if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    if (body.website) return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    const name = String(body.name ?? "").trim()
    const phone = String(body.phone ?? "").trim()
    const email = String(body.email ?? "").trim()
    const type = String(body.type ?? "").trim()
    const location = String(body.location ?? "").trim()
    const area = String(body.area ?? "").trim()
    const message = String(body.message ?? "").trim()
    const fileName = String(body.fileName ?? "").trim()

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Нэр болон утасны дугаар заавал шаардлагатай." },
        { status: 400 }
      )
    }

    if ([name, phone, email, type, location, area, message, fileName].some(v => v.length > 2000)) {
      return NextResponse.json({ error: "Мэдээлэл хэт урт байна. / Input is too long." }, { status: 400 })
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY
    if (!accessKey) return NextResponse.json({ error: "Илгээх үйлчилгээ тохируулагдаагүй байна. 9609 2515 дугаарт залгана уу. / Quote delivery is not configured. Please call +976 9609 2515." }, { status: 503 })
    {
      const emailRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `ТӨГС ТОНОГТ — Шинэ үнийн санал (${name} | ${phone})`,
          from_name: "Төгс Тоногт Вэбсайт",
          replyto: email || undefined,
          "Захиалагчийн нэр": name,
          "Утасны дугаар": phone,
          "И-мэйл хаяг": email || "-",
          "Төслийн төрөл": type || "-",
          "Байршил": location || "-",
          "Талбайн хэмжээ (м²)": area || "-",
          "Хавсралт файл": fileName || "-",
          "Нэмэлт мэдээлэл": message || "-",
        }),
      })

      const result = await emailRes.json().catch(() => null)
      if (!emailRes.ok || result?.success !== true) {
        console.error("Quote delivery failed, status:", emailRes.status)
        return NextResponse.json(
          { error: "И-мэйл илгээхэд алдаа гарлаа." },
          { status: 502 }
        )
      }
    }

    return NextResponse.json({ ok: true })
  } catch {
    console.error("Quote API request failed")
    return NextResponse.json(
      { error: "Хүсэлт илгээхэд алдаа гарлаа." },
      { status: 500 }
    )
  }
}
