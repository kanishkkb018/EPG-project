export async function fetchUpstoxQuote(instrumentKey: string) {
  const res = await fetch(`https://api.upstox.com/v2/market-quote/quotes?instrument_key=${instrumentKey}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${process.env.UPSTOX_BEARER_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Upstox API error: ${res.statusText}`);
  }

  const data = await res.json();
  return data;
}

