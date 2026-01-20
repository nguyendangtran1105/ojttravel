import { notFound } from 'next/navigation';
import { getDestinationById } from '@/services/destinationService';
import BookingForm from './BookingForm';
import Navbar from '@/components/layout/Navbar';
import { ROUTES } from '@/utils/constants';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';

// Format VND currency
function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
}

export default async function BookingDetailPage({ params }) {
  const { id } = await params;
  const dest = await getDestinationById(id);

  if (!dest) {
    return notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="section">
          <div className="container max-w-4xl">
            <Link href={ROUTES.BOOKING}>
              <Button variant="ghost" size="sm" className="mb-6">
                ← Quay lại
              </Button>
            </Link>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="relative h-96 rounded-xl overflow-hidden border border-slate-800">
                <Image
                  src={dest.image || 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'}
                  alt={dest.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-orange-400 text-sm font-semibold mb-1">{dest.region}</p>
                  <h1 className="text-3xl font-black text-white mb-2">{dest.name}</h1>
                  <p className="text-slate-300">{dest.description}</p>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <p className="text-sm text-slate-400 mb-1">Giá từ</p>
                  <p className="text-2xl font-black text-orange-400">{formatVND(dest.basePrice)}</p>
                </div>
              </div>
            </div>

            <BookingForm destination={dest} />
          </div>
        </section>
      </main>
    </>
  );
}
