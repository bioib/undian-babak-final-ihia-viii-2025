import FinalistCard from '@/components/FinalistCard';
import FinalistOrderCard from '@/components/FinalistOrderCard';
import MainCard from '@/components/MainCard';
import finalis from '@/data/finalis.json';

export default function Home() {
  const categories = ['ALKES', 'GERMAS', 'MPK', 'SPGDT', 'TIK'];

  return (
    <div className='max-w-7xl w-full grid grid-cols-4 mx-auto gap-4 h-[80vh]'>
      {/* Finalist Card */}
      <div className='col-span-1 overflow-hidden'>
        <FinalistCard finalis={finalis} categories={categories} />
      </div>

      <div className='col-span-2'>
        {/* Main card */}
        <MainCard />
      </div>

      <div className='col-span-1 overflow-hidden'>
        {/* FinalistOrder Card */}
        <FinalistOrderCard />
      </div>
    </div>
  );
}
