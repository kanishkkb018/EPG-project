// app/api/market-news/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiKey = process.env.GNEWS_API_KEY;
    const response = await fetch(
      `https://gnews.io/api/v4/search?q=stock%20market&lang=en&max=10&apikey=${apiKey}`
    );
    
    if (!response.ok) {
      throw new Error(`GNews API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    return NextResponse.json(data.articles);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}