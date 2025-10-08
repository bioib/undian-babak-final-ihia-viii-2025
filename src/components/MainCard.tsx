'use client';

import Image from 'next/image';
import LogoIHIAVIII from '@/../public/logo-ihia-viii.png';
import ControllerButtons from './ControllerButtons';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import {
  useCategoryStore,
  useFinalistOrderStore,
  useSerialNumberStore,
} from '@/lib/store';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { useEffect } from 'react';
import { motion, useAnimate } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function MainCard() {
  const serialNumber = useSerialNumberStore((state) => state.serialNumber);
  const category = useCategoryStore((state) => state.category);
  const finalists = useFinalistOrderStore((state) => state.finalists);
  const isRolling = useFinalistOrderStore((state) => state.isRolling);

  const [scope, animate] = useAnimate();

  useEffect(() => {}, [serialNumber, isRolling]);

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

        <div className='grow'>
          {/* Roller container */}
          <div className='relative overflow-clip overflow-y-visible rounded-md'>
            <ChevronUp
              className='absolute -bottom-7 left-1/2 -translate-x-1/2'
              size={32}
            />
            <ChevronDown
              className='absolute -top-7 left-1/2 -translate-x-1/2'
              size={32}
            />

            {/* Roller items */}
            <motion.ol
              ref={scope}
              className=' flex w-lg gap-2 h-full'
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {finalists.length < 1 && (
                <div className='flex flex-col w-lg gap-2 items-center justify-center'>
                  <div className='grow space-y-4'>
                    <Skeleton className='h-4 w-md rounded-md' />
                    <Skeleton className='h-4 w-sm rounded-md' />
                  </div>
                  <div className='flex gap-2 justify-center'>
                    <Skeleton className='h-4 w-18 rounded-md' />
                    <Skeleton className='h-4 w-24 rounded-md' />
                  </div>
                </div>
              )}
              {finalists &&
                [...finalists, ...finalists, ...finalists].map(
                  (finalist, i) => (
                    <li
                      key={i}
                      className='snap-center flex flex-col bg-primary text-background shrink-0 border rounded-md p-3 w-lg'
                    >
                      <div className='font-medium w-full flex grow flex-col'>
                        {finalist.title}
                        <span className='font-normal text-muted'>
                          {finalist.innovator}
                        </span>
                      </div>
                      <div className='flex items-center gap-2 justify-center my-2'>
                        <Badge variant={'secondary'}>{finalist.province}</Badge>
                        <Badge variant={'secondary'}>{finalist.city}</Badge>
                      </div>
                    </li>
                  )
                )}
            </motion.ol>
          </div>
        </div>

        <ControllerButtons animate={animate} scope={scope} />
      </CardContent>
    </Card>
  );
}
