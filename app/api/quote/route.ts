import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import rawData from '@/data/instrument_keys.json'; // your full JSON file

const BATCH_SIZE = 25;

const instrumentKeys: string[] = (rawData as Array<any>).map((item: any) => item.instrument_key);

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const start = (page - 1) * BATCH_SIZE;
  const end = start + BATCH_SIZE;

  const batch = instrumentKeys.slice(start, end);

  if (batch.length === 0) {
    return NextResponse.json({ error: 'No more stocks to fetch' }, { status: 404 });
  }

  try {
    const response = await axios.get('https://api.upstox.com/v2/market-quote/quotes', {
      params: {
        instrument_key: batch.join(','),
      },
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${process.env.UPSTOX_BEARER_TOKEN}`,
      },
    });

    return NextResponse.json({
      data: response.data.data,
      page,
      totalPages: Math.ceil(instrumentKeys.length / BATCH_SIZE),
    });
  } catch (error: any) {
    console.error('Error fetching batch:', error?.response?.data || error.message);
    return NextResponse.json({ error: 'Batch fetch failed' }, { status: 500 });
  }
}
