'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Eased wheel scrolling for the whole site. Off for reduced motion; dialogs and the open menu keep native scrolling.
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      prevent: (node) => !!node.closest('dialog, .site-menu'),
      virtualScroll: () => document.documentElement.style.overflow !== 'hidden', // the menu locks the page this way
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
