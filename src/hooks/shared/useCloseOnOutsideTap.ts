import { useEffect } from 'react';

export function useCloseOnOutsideTap(
  isOpen: boolean,
  onClose: () => void,
  keepOpenSelector: string
): void {
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const { target } = event;
      if (target instanceof Element && target.closest(keepOpenSelector)) return;
      onClose();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen, onClose, keepOpenSelector]);
}