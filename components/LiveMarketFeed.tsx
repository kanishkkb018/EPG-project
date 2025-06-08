'use client';
import { useEffect, useState } from 'react';
import io, { Socket } from 'socket.io-client';

let socket: Socket;

type Tick = {
  ts: string;
  lp: number;
  v: number;
};

const LiveMarketFeed = () => {
  const [tick, setTick] = useState<Tick | null>(null);

  useEffect(() => {
    socket = io('http://localhost:3000'); // Change if using a deployed domain

    socket.on('market_feed', (data) => {
      setTick(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="p-4 bg-gray-900 text-white rounded shadow-md w-fit">
      <h2 className="text-xl font-bold">Live Market Feed</h2>
      {tick ? (
        <>
          <p><strong>Symbol:</strong> {tick.ts}</p>
          <p><strong>LTP:</strong> ₹{tick.lp}</p>
          <p><strong>Volume:</strong> {tick.v}</p>
        </>
      ) : (
        <p>Waiting for tick data...</p>
      )}
    </div>
  );
};

export default LiveMarketFeed;
