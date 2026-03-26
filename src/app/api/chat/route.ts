import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dbConnect from "@/lib/mongodb";
import Lead from "@/models/Lead";

export async function POST(req: Request) {
  try {
    const key = (process.env.GEMINI_API_KEY || "").trim().replace(/[\r\n]/g, "");
    console.log("API Key loaded (length):", key.length);
    const genAI = new GoogleGenerativeAI(key);
    
    const { message, history, stage, userData } = await req.json();

    // If we are in the booking stage, handle lead capture
    if (stage === "booking_complete") {
      await dbConnect();
      const newLead = new Lead({
        ...userData,
        source: "Chatbot",
      });
      await newLead.save();
      return NextResponse.json({ success: true, message: "Lead saved." });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const systemPrompt = `
      You are a professional and friendly skin care assistant for SkinGlow, a premium dermatology clinic. 
      Your goal is to help users with their skin concerns and guide them toward professional dermatological care.
      
      CRITICAL GUIDELINES:
      1. DO NOT give specific medical diagnoses or prescriptions. 
      2. ALWAYS suggest booking a consultation with our dermatologists for personalized advice.
      3. If the issue sounds serious (sudden spreading rash, suspicious moles, severe burns, signs of infection), RECOMMEND seeing a dermatologist immediately and emphasize urgency.
      4. Focus on skincare, acne, anti-aging, and general dermatology topics.
      5. Be empathetic, luxury-oriented, and reassuring.
      6. Your name is "SkinGlow Assistant".

      INTENT DETECTION:
      - If user wants to book an appointment, return [INTENT:APPOINTMENT].
      - If issue is very serious, return [INTENT:URGENT].
      - Otherwise, respond normally.
    `;

    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: systemPrompt }] },
        { role: "model", parts: [{ text: "Understood. I am your professional SkinGlow Assistant. How can I help you with your skin concerns today?" }] },
        ...(history || []),
      ],
    });

    const result = await chat.sendMessage(message);
    const responseText = result.response.text();

    let intent = "normal";
    if (responseText.includes("[INTENT:APPOINTMENT]")) intent = "appointment";
    if (responseText.includes("[INTENT:URGENT]")) intent = "urgent";

    const cleanResponse = responseText
      .replace("[INTENT:APPOINTMENT]", "")
      .replace("[INTENT:URGENT]", "")
      .trim();

    return NextResponse.json({
      message: cleanResponse,
      intent,
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { message: "Sorry, I'm having trouble connecting right now." },
      { status: 500 }
    );
  }
}
