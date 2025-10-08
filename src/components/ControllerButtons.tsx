'use client';

import { useRef, useEffect, useState } from 'react';
import { Button } from './ui/button';
import {
  animate,
  AnimationPlaybackControls,
  AnimationScope,
} from 'motion/react';
import { useFinalistOrderStore, useSerialNumberStore } from '@/lib/store';

interface ControllerButtonsProps {
  animate: typeof animate;
  scope: AnimationScope;
}

export default function ControllerButtons({
  animate,
  scope,
}: ControllerButtonsProps) {
  const animationRef = useRef<AnimationPlaybackControls | null>(null);
  const isStoppingRef = useRef(false);
  const lastSelectedIndexRef = useRef<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);

  const { finalists, addToOrder, removeFromFinalists } =
    useFinalistOrderStore();
  const { increaseSerialNumber } = useSerialNumberStore();

  // 🧩 Stop animasi otomatis kalau finalist kosong
  useEffect(() => {
    if (finalists.length === 0 && animationRef.current) {
      animationRef.current.stop();
      animationRef.current = null;
      setIsRolling(false);
      if (scope.current) scope.current.style.transform = 'translateX(0px)';
    }
  }, [finalists, scope]);

  const handleStartRoll = async () => {
    if (animationRef.current || isStoppingRef.current) return;
    if (finalists.length <= 0) return;

    // 🧹 Hapus finalist sebelumnya hanya saat mulai baru
    if (lastSelectedIndexRef.current !== null) {
      removeFromFinalists(lastSelectedIndexRef.current);
      lastSelectedIndexRef.current = null;
    }

    // Reset posisi
    if (scope.current) {
      scope.current.style.transform = 'translateX(0px)';
    }

    const container = scope.current;
    const firstItem = container?.children[0] as HTMLElement;
    if (!firstItem) return;

    const itemWidth = firstItem.offsetWidth;
    const gap = 8;
    const loopDistance = (itemWidth + gap) * finalists.length;

    // 🚀 Kecepatan konstan
    const SPEED_PX_PER_SEC = 5000;
    const duration = loopDistance / SPEED_PX_PER_SEC;

    animationRef.current = animate(
      scope.current,
      { x: [0, -loopDistance] },
      {
        duration,
        repeat: Infinity,
        ease: 'linear',
        repeatType: 'loop',
      }
    );

    setIsRolling(true);
  };

  const handleStopRoll = async () => {
    if (!animationRef.current || !scope.current || isStoppingRef.current)
      return;

    isStoppingRef.current = true;
    setIsRolling(false);

    animationRef.current.stop();
    animationRef.current = null;

    const currentMatrix = new DOMMatrix(
      window.getComputedStyle(scope.current).transform
    );
    const currentX = currentMatrix.m41;

    // 🎰 Slow down stop
    const randomDistance = Math.floor(Math.random() * 800) + 400;
    const finalX = currentX - randomDistance;

    await animate(
      scope.current,
      { x: finalX },
      {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
      }
    );

    const container = scope.current;
    const items = Array.from(container.children) as HTMLElement[];
    if (items.length === 0) {
      isStoppingRef.current = false;
      return;
    }

    const itemWidth = items[0].offsetWidth;
    const gap = 8;
    const singleItemDistance = itemWidth + gap;

    const finalMatrix2 = new DOMMatrix(
      window.getComputedStyle(scope.current).transform
    );
    const finalTransformX = finalMatrix2.m41;

    let rawIndex = Math.round(Math.abs(finalTransformX) / singleItemDistance);
    rawIndex = rawIndex % finalists.length;

    const selected = finalists[rawIndex];
    const targetOffset = -(rawIndex * singleItemDistance);

    // 🧲 Snap halus
    await animate(
      scope.current,
      { x: targetOffset },
      {
        duration: 0.4,
        ease: 'easeInOut',
      }
    );

    // 🏁 Tambahkan ke urutan finalis
    addToOrder(selected);
    increaseSerialNumber();

    // Simpan index supaya nanti dihapus saat "Mulai" berikutnya
    lastSelectedIndexRef.current = rawIndex;

    isStoppingRef.current = false;
  };

  const isDisabled = finalists.length === 0 || isStoppingRef.current;

  return (
    <div className='flex items-center gap-2 justify-center w-full'>
      <Button onClick={handleStartRoll} disabled={isDisabled || isRolling}>
        Mulai
      </Button>
      <Button
        variant='destructive'
        onClick={handleStopRoll}
        disabled={isDisabled || !isRolling}
      >
        Stop
      </Button>
    </div>
  );
}
