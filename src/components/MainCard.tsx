'use client';

import Image from 'next/image';
import LogoIHIAVIII from '@/../public/logo-ihia-viii.png';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import {
  useCategoryStore,
  useFinalistOrderStore,
  useSerialNumberStore,
} from '@/lib/store';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';

export default function MainCard() {
  const serialNumber = useSerialNumberStore((s) => s.serialNumber);
  const increaseSerialNumber = useSerialNumberStore(
    (s) => s.increaseSerialNumber
  );
  const category = useCategoryStore((s) => s.category);
  const { finalists, finalistOrder, addToOrder, removeFromFinalists } =
    useFinalistOrderStore();

  const [isRolling, setIsRolling] = useState(false);
  const [currentTitle, setCurrentTitle] = useState<string | null>(null);
  const [winner, setWinner] = useState<any>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastSelectedIndexRef = useRef<number | null>(null);

  // 🎬 Mulai undian
  const handleStart = () => {
    if (finalists.length === 0 || isRolling) return;

    // 🧹 Hapus finalis sebelumnya hanya saat mulai baru
    if (lastSelectedIndexRef.current !== null) {
      removeFromFinalists(lastSelectedIndexRef.current);
      lastSelectedIndexRef.current = null;
    }

    setIsRolling(true);
    setWinner(null);

    // mulai ganti cepat tiap 100ms
    intervalRef.current = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * finalists.length);
      setCurrentTitle(finalists[randomIndex].title);
    }, 10);
  };

  // 🛑 Berhenti undian
  const handleStop = () => {
    if (!isRolling) return;

    setIsRolling(false);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (finalists.length === 0 || !currentTitle) return;

    // Tentukan final winner berdasarkan teks terakhir
    const winnerObj = finalists.find((f) => f.title === currentTitle);
    if (!winnerObj) return;

    setWinner(winnerObj);
    addToOrder(winnerObj);
    increaseSerialNumber();

    // simpan index supaya nanti bisa dihapus
    const index = finalists.findIndex((f) => f.title === winnerObj.title);
    lastSelectedIndexRef.current = index;
  };

  // 💡 Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <Card className='h-full'>
      <CardHeader className='flex flex-col gap-4 items-center'>
        <Image src={LogoIHIAVIII} alt='Logo IHIA VIII' height={64} priority />
        <CardTitle className='text-xl flex flex-col items-center text-center gap-2'>
          <h1>Undian Nomor Urut Peserta Babak Final</h1>
          <Badge className='text-sm'>{category}</Badge>
        </CardTitle>
      </CardHeader>

      <Separator />

      <CardContent className='text-center flex flex-col grow gap-6'>
        <h2 className='font-medium h-8'>Nomor Urut {serialNumber}</h2>

        <div className='grow flex flex-col justify-center items-center'>
          {finalists.length < 1 ? (
            <div className='flex flex-col gap-2 items-center'>
              <Skeleton className='h-6 w-64 rounded-md' />
              <Skeleton className='h-6 w-48 rounded-md' />
            </div>
          ) : (
            <AnimatePresence mode='wait'>
              <motion.h2
                key={currentTitle || 'idle'}
                // initial={{ opacity: 0, y: 10 }}
                // animate={{ opacity: 1, y: 0 }}
                // exit={{ opacity: 0, y: -10 }}
                // transition={{ duration: 0.15 }}
                className='text-3xl md:text-4xl font-bold text-primary text-balance max-w-2xl line-clamp-5'
              >
                {currentTitle || '—'}
              </motion.h2>
            </AnimatePresence>
          )}

          {/* {winner && (
            <motion.p
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className='mt-4 text-lg font-medium text-green-600'
            >
              🎉 Pemenang: {winner.title}
            </motion.p>
          )} */}
        </div>

        {/* Tombol Mulai & Stop */}
        <div className='flex justify-center gap-2'>
          <Button
            onClick={handleStart}
            disabled={isRolling || finalists.length === 0}
          >
            Mulai
          </Button>
          <Button
            variant='destructive'
            onClick={handleStop}
            disabled={!isRolling}
          >
            Stop
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
