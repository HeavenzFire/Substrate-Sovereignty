import React, { useEffect, useState, useCallback } from 'react';

const Heartbeat: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [wakeLock, setWakeLock] = useState<WakeLockSentinel | null>(null);

  const requestWakeLock = useCallback(async () => {
    if (!('wakeLock' in navigator)) {
      setError('E_UNSUPPORTED_PLATFORM');
      return;
    }

    try {
      const sentinel = await navigator.wakeLock.request('screen');
      
      sentinel.onrelease = () => {
        setIsActive(false);
        setWakeLock(null);
      };

      setWakeLock(sentinel);
      setIsActive(true);
      setError(null);
    } catch (err: any) {
      setError(`E_LOCK_FAILED: ${err.name}`);
      setIsActive(false);
    }
  }, []);

  const releaseWakeLock = useCallback(async () => {
    if (wakeLock) {
      await wakeLock.release();
      setWakeLock(null);
      setIsActive(false);
    }
  }, [wakeLock]);

  // Auto-request on mount if previously active? No, let's keep it manual for safety.
  // Re-request on visibility change if active
  useEffect(() => {
    const handleVisibilityChange = async () => {
      if (wakeLock !== null && document.visibilityState === 'visible') {
        await requestWakeLock();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (wakeLock) wakeLock.release();
    };
  }, [wakeLock, requestWakeLock]);

  const toggle = () => {
    if (isActive) {
      releaseWakeLock();
    } else {
      requestWakeLock();
    }
  };

  return (
    <button
      onClick={toggle}
      className={`relative flex items-center gap-3 border px-4 py-2 font-mono text-xs uppercase transition-all
        ${isActive 
          ? 'border-green-500 bg-green-950/30 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.2)]' 
          : 'border-zinc-800 bg-black text-zinc-600 hover:border-zinc-600'
        }`}
    >
      <div className={`h-2 w-2 rounded-full ${isActive ? 'animate-pulse bg-green-500' : 'bg-zinc-700'}`} />
      <span>{isActive ? 'Power: RESTORED' : 'Power: DORMANT'}</span>
      {error && <span className="absolute -bottom-5 left-0 text-[9px] text-red-700">{error}</span>}
    </button>
  );
};

export default Heartbeat;
