import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
  try {
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured on the server." },
        { status: 500 },
      );
    }

    const body = await req.json();
    const text: string = typeof body.text === "string" ? body.text.trim() : "";
    const imageBase64: string =
      typeof body.imageBase64 === "string" ? body.imageBase64 : "";
    const mimeType: string =
      typeof body.mimeType === "string" ? body.mimeType : "image/jpeg";

    if (!text && !imageBase64) {
      return NextResponse.json(
        { error: "Please provide document text or upload an image." },
        { status: 400 },
      );
    }

    if (text.length > 8000) {
      return NextResponse.json(
        { error: "Document text is too long (max 8,000 characters)." },
        { status: 400 },
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are ShohojDocs, an accessibility AI built for Bangladesh (SDG 10: Reduced Inequalities).
Analyze the provided document (text or image) and translate complex English/Bengali/bureaucratic terms into plain, simple Bangla and English so an elderly or low-literacy citizen can understand immediately.
Flag any suspicious advance-fee scams, hidden penalties, or urgent pressure tactics.
Respond strictly matching the requested JSON schema.`;

    const contents: Array<
      string | { inlineData: { data: string; mimeType: string } }
    > = [prompt];
    if (imageBase64) {
      const cleanBase64 = imageBase64.includes(",")
        ? imageBase64.split(",")[1]
        : imageBase64;
      contents.push({
        inlineData: {
          data: cleanBase64,
          mimeType,
        },
      });
    }
    if (text) {
      contents.push(`Document Text:\n${text}`);
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            docType: { type: Type.STRING },
            summaryBn: { type: Type.STRING },
            summaryEn: { type: Type.STRING },
            riskLevel: {
              type: Type.STRING,
              enum: ["SAFE", "CAUTION", "HIGH_RISK"],
            },
            riskReasonBn: { type: Type.STRING },
            riskReasonEn: { type: Type.STRING },
            deadline: { type: Type.STRING },
            actions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  detail: { type: Type.STRING },
                  urgent: { type: Type.BOOLEAN },
                },
                required: ["label", "detail"],
              },
            },
            extractedFields: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  key: { type: Type.STRING },
                  value: { type: Type.STRING },
                },
                required: ["key", "value"],
              },
            },
          },
          required: [
            "title",
            "docType",
            "summaryBn",
            "summaryEn",
            "riskLevel",
            "riskReasonBn",
            "riskReasonEn",
            "deadline",
            "actions",
            "extractedFields",
          ],
        },
      },
    });

    const rawText = response.text;
    if (!rawText) {
      throw new Error("Empty response from AI model.");
    }

    const parsed = JSON.parse(rawText);
    return NextResponse.json({
      id: `live-${Date.now()}`,
      ...parsed,
      sourceText: text || "Uploaded Document Image",
      isSimulated: false,
    });
  } catch (err) {
    console.error("Analyze API error:", err);
    return NextResponse.json(
      {
        error:
          "Failed to analyze document. Please try again or use a sample document.",
      },
      { status: 500 },
    );
  }
}
