
export const runtime = "nodejs";

export async function POST(request) {
  try {
    const { kind, topic } = await request.json();

    if (!topic || !String(topic).trim()) {
      return Response.json(
        { error: "वीडियो का विषय लिखें।" },
        { status: 400 }
      );
    }

    const key = process.env.OPENAI_API_KEY;

    if (!key) {
      return Response.json(
        { error: "OPENAI_API_KEY सेट नहीं है।" },
        { status: 500 }
      );
    }

    const prompts = {
      ideas: "हिंदी में 8 मौलिक YouTube वीडियो आइडिया दें। JSON: {\"items\":[\"आइडिया\"]}",
      script: "इस विषय पर 3-5 मिनट की हिंदी faceless YouTube स्क्रिप्ट बनाएं। Hook, मुख्य जानकारी, उदाहरण और CTA शामिल करें। JSON: {\"text\":\"स्क्रिप्ट\"}",
      metadata: "हिंदी YouTube वीडियो के लिए सही title और description तथा hashtags बनाएं। JSON: {\"title\":\"टाइटल\",\"description\":\"डिस्क्रिप्शन\"}"
    };

    if (!prompts[kind]) {
      return Response.json(
        { error: "अमान्य अनुरोध।" },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${key}`
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: "आप हिंदी YouTube कंटेंट विशेषज्ञ हैं। सटीक और उपयोगी जानकारी दें। JSON ही लौटाएँ।"
            },
            {
              role: "user",
              content: `${prompts[kind]}\nविषय: ${topic}`
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "OpenAI API Error" },
        { status: response.status }
      );
    }

    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return Response.json(
        { error: "AI से जवाब नहीं मिला।" },
        { status: 502 }
      );
    }

    return Response.json(JSON.parse(content));

  } catch (error) {
    return Response.json(
      { error: "Server Error: " + (error.message || "Unknown error") },
      { status: 500 }
    );
  }
}
