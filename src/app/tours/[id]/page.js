import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTourById } from '@/services/travelService';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/utils/constants';
import Navbar from '@/components/layout/Navbar';

export default async function TourDetailPage({ params }) {
  const { id } = await params;
  const tour = await getTourById(id).catch(() => null);
  if (!tour) return notFound();

  return (
    <>
      <Navbar />
      <main className="section pt-16">
        <div className="container grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-orange-400 text-sm font-semibold">TOUR #{tour.id}</p>
            <h1 className="text-3xl font-black text-white">{tour.title}</h1>
            <p className="text-slate-300">{tour.description}</p>
            <div className="flex gap-3">
              <Link href={ROUTES.BOOKING}>
                <Button as="span">Book now</Button>
              </Link>
              <Link href={ROUTES.HOME}>
                <Button variant="ghost">Quay lại</Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[tour.thumbnail, ...(tour.images || []).slice(0, 3)].filter(Boolean).map((src, i) => (
              <div key={i} className="relative aspect-[4/3] rounded-lg overflow-hidden border border-slate-800">
                <Image src={src} alt={tour.title} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

