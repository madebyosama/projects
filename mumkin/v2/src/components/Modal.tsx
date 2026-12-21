'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

// Native <dialog>: focus trap, Escape and the backdrop come with it. Closing goes back to the page underneath.
export default function Modal({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className="modal" aria-label={label} onClose={() => router.back()} onClick={(e) => e.target === ref.current && ref.current?.close()}>
      <div className="modal-body">
        <button type="button" className="modal-x" aria-label="Close" onClick={() => ref.current?.close()}>×</button>
        {children}
      </div>
    </dialog>
  );
}
