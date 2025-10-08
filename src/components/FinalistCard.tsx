'use client';

import { useCategoryStore, useFinalistOrderStore } from '@/lib/store';
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardContent,
} from './ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useEffect } from 'react';
import { Category, Finalist } from '@/types';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';

export default function FinalistCard({
  finalis,
  categories,
}: {
  finalis?: Partial<Finalist>[];
  categories: Array<string>;
}) {
  const category = useCategoryStore((state) => state.category);
  const updateCategory = useCategoryStore((state) => state.updateCategory);
  const updateFinalists = useFinalistOrderStore(
    (state) => state.updateFinalist
  );

  const handleCategoryChange = (v: Category) => {
    updateCategory(Category[v]);
    updateFinalists(
      (finalis?.filter((f) => f.category === category) || []) as Finalist[]
    );
  };

  useEffect(() => {
    updateFinalists(
      (finalis?.filter((f) => f.category === category) || []) as Finalist[]
    );

    return () => {};
  }, [category, finalis, updateFinalists]);
  return (
    <Card className='h-full'>
      <CardHeader className='flex items-center justify-between'>
        <CardTitle>Daftar Finalis</CardTitle>
        <CardAction>
          <Select value={category} onValueChange={handleCategoryChange}>
            <SelectTrigger className=''>
              <SelectValue placeholder='category' />
            </SelectTrigger>
            <SelectContent>
              {categories.map((f, i) => (
                <SelectItem key={i} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent
        className='overflow-y-scroll px-0'
        style={{ scrollbarWidth: 'thin' }}
      >
        <ul className='flex flex-col gap-2'>
          {finalis
            ?.filter((f) => f.category === category)
            .map((d, i) => (
              <li key={i} className='px-6 flex flex-col gap-3'>
                <div>
                  <h3 className='font-medium'>{d.title}</h3>
                  <p>{d.innovator}</p>
                  <div className='space-x-2'>
                    <Badge variant={'outline'}>{d.category}</Badge>
                    <Badge variant={'outline'}>{d.city}</Badge>
                  </div>
                </div>
                <Separator />
              </li>
            ))}
        </ul>
      </CardContent>
    </Card>
  );
}
