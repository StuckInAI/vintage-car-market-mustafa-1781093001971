import { useState, useEffect } from 'react';

export function useCountdown(endTime: string): { hours: number; minutes: number; seconds: number; expired: boolean; totalSeconds: number } {
  const calc = () => {
    const diff = Math.max(0, Math.floor((new Date(endTime).getTime() - Date.now()) / 1000));
    return {
      hours: Math.floor(diff / 3600),
      minutes: Math.floor((diff % 3600) / 60),
      seconds: diff % 60,
      expired: diff <= 0,
      totalSeconds: diff,
    };
  };

  const [state, setState] = useState(calc);

  useEffect(() => {
    const interval = setInterval(() => setState(calc()), 1000);
    return () => clearInterval(interval);
  }, [endTime]);

  return state;
}
