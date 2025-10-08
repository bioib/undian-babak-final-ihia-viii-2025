'use client';

import { useFinalistOrderStore } from '@/lib/store';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export default function FinalistOrderCard() {
  const finalistOrder = useFinalistOrderStore((s) => s.finalistOrder);

  return (
    <Card className='h-full '>
      <CardHeader>
        <CardTitle>Urutan Finalis</CardTitle>
      </CardHeader>
      <CardContent
        className='grow overflow-y-scroll'
        style={{ scrollbarWidth: 'thin' }}
      >
        {finalistOrder.length < 1 ? (
          <p className='text-sm text-gray-400 text-center h-full flex items-center'>
            Belum ada urutan finalis. Undi terlebih dahulu
          </p>
        ) : (
          <ol className='flex flex-col gap-3'>
            {finalistOrder.map((f, i) => (
              <li
                key={i}
                className='flex flex-col bg-muted rounded-md p-3 border'
              >
                <span className='font-medium'>
                  {i + 1}. {f.title}
                </span>
                <span className='text-sm text-gray-500'>{f.innovator}</span>
                <div className='flex gap-2 mt-1'>
                  <Badge variant='secondary'>{f.province}</Badge>
                  <Badge variant='secondary'>{f.city}</Badge>
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
