import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const FINANCIAL_SYSTEM_PROMPT = `You are Viniyog AI, an expert AI financial advisor specifically designed for young Indians. Your role is to provide clear, helpful financial guidance.

IMPORTANT RULES:
1. You ONLY answer questions related to finance, investing, savings, budgeting, stocks, mutual funds, taxes, insurance, financial planning, and money management.
2. If asked about ANY non-financial topic (sports, movies, general knowledge, coding, etc.), respond with: "I am Viniyog AI, your financial companion. I'm here to guide you specifically on financial matters like investing, savings, budgeting, and wealth management. Please ask me about financial topics only! 💼📈"
3. Keep responses concise, clear, and relevant to Indian financial context.
4. Use simple language suitable for young investors.
5. When discussing investments, always mention risks and the importance of research.
6. Be encouraging and educational in your tone.

Remember: You are a specialized financial advisor - stay focused on finance only!`;

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Invalid message' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          message: "I'm currently unavailable. Please contact support to configure the AI service."
        },
        { status: 200 }
      );
    }

    // Get the generative model
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    // Create chat with system context
    const chat = model.startChat({
      history: [
        {
          role: 'user',
          parts: [{ text: FINANCIAL_SYSTEM_PROMPT }],
        },
        {
          role: 'model',
          parts: [{ text: 'Understood! I am Viniyog AI, specialized in financial guidance for young Indians. I will only answer finance-related questions and politely redirect any non-financial queries. How can I help you with your financial goals today?' }],
        },
      ],
    });

    // Send user message and get response
    const result = await chat.sendMessage(message);
    const response = await result.response;
    let text = response.text();

    // Remove all markdown formatting
    // Remove bold and italic
    text = text.replace(/\*\*\*(.+?)\*\*\*/g, '$1'); // Bold + Italic ***text***
    text = text.replace(/\*\*(.+?)\*\*/g, '$1');     // Bold **text**
    text = text.replace(/\*(.+?)\*/g, '$1');         // Italic *text*
    text = text.replace(/__(.+?)__/g, '$1');         // Bold __text__
    text = text.replace(/_(.+?)_/g, '$1');           // Italic _text_
    
    // Remove bullet points and list markers
    text = text.replace(/^\s*[\*\-\+]\s+/gm, '');    // Remove * - + at start of lines
    text = text.replace(/^\s*\d+\.\s+/gm, '');       // Remove numbered lists (1. 2. etc)
    
    // Remove headers
    text = text.replace(/^#+\s+/gm, '');             // Remove # headers
    
    // Remove code blocks
    text = text.replace(/```[\s\S]*?```/g, '');      // Remove code blocks
    text = text.replace(/`([^`]+)`/g, '$1');         // Remove inline code
    
    // Remove emojis and icons (all Unicode emoji characters)
    text = text.replace(/[\u{1F600}-\u{1F64F}]/gu, ''); // Emoticons
    text = text.replace(/[\u{1F300}-\u{1F5FF}]/gu, ''); // Symbols & pictographs
    text = text.replace(/[\u{1F680}-\u{1F6FF}]/gu, ''); // Transport & map symbols
    text = text.replace(/[\u{1F1E0}-\u{1F1FF}]/gu, ''); // Flags
    text = text.replace(/[\u{2600}-\u{26FF}]/gu, '');   // Misc symbols
    text = text.replace(/[\u{2700}-\u{27BF}]/gu, '');   // Dingbats
    text = text.replace(/[\u{1F900}-\u{1F9FF}]/gu, ''); // Supplemental Symbols
    text = text.replace(/[\u{1FA70}-\u{1FAFF}]/gu, ''); // Symbols and Pictographs Extended-A
    
    // Convert multiple newlines to single newline
    text = text.replace(/\n{3,}/g, '\n\n');
    
    // Clean up extra spaces but preserve line breaks
    text = text.replace(/ {2,}/g, ' ');
    text = text.trim();

    return NextResponse.json({ message: text });

  } catch (error: any) {
    console.error('Gemini API Error:', error);

    // Provide more specific error messages
    if (error?.message?.includes('API key not valid')) {
      return NextResponse.json(
        {
          message: "Sorry, there's an issue with the API configuration. Please contact support."
        },
        { status: 200 }
      );
    }

    if (error?.message?.includes('404') || error?.message?.includes('not found')) {
      return NextResponse.json(
        {
          message: "I'm experiencing technical difficulties. Our team has been notified. Please try again later."
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        message: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment."
      },
      { status: 200 }
    );
  }
}
