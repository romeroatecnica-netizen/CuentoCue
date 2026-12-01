import { useEffect, useRef } from 'react';

interface AdSlotProps {
  slotId: string;
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdSlot({ slotId, label = 'Advertisement' }: AdSlotProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (pushedRef.current) return;
    pushedRef.current = true;
    try {
      if (typeof window !== 'undefined' && Array.isArray(window.adsbygoogle)) {
        window.adsbygoogle.push({});
      }
    } catch {
      // Ignore AdSense initialization errors in offline/adblock environments
    }
  }, []);

  return (
    <aside
      aria-label={label}
      className="no-print w-full min-h-[104px] bg-white border border-slate-200 rounded-xl flex items-center justify-center overflow-hidden px-4 py-3"
    >
      <div className="w-full text-center">
        <ins
          className="adsbygoogle block w-full min-h-[90px]"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-4319665628083464"
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
