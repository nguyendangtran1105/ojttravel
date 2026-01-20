import { Card } from '@/components/ui/Card';
import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';
import { getDestinations } from '@/services/destinationService';
import { ROUTES } from '@/utils/constants';

// Format VND currency
function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
}

export default async function BookingPage() {
  const destinations = await getDestinations();

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="section">
          <div className="container">
            <div className="text-center mb-8">
              <p className="text-slate-400 text-xs uppercase tracking-[0.2em]">Đặt chỗ ngay</p>
              <h1 className="text-3xl font-black text-white mt-2">BOOK YOUR DESTINATION</h1>
              <p className="text-slate-300 text-sm mt-3 max-w-2xl mx-auto">
                Chọn điểm đến yêu thích của bạn và bắt đầu hành trình khám phá tuyệt vời
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
              {destinations.map((dest) => (
                <Link key={dest.id} href={ROUTES.BOOKING_DETAIL(dest.id)}>
                  <Card className="overflow-hidden hover:bg-slate-900/80 transition cursor-pointer h-full">
                    <div className="relative h-64 w-full">
                      <Image
                        src={dest.image || 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80'}
                        alt={dest.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-black text-white mb-1">{dest.name}</h3>
                          <p className="text-xs text-orange-400 font-semibold">{dest.region}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{dest.description}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-slate-400">Giá từ</span>
                        <span className="text-lg font-black text-orange-400">{formatVND(dest.basePrice)}</span>
                      </div>
                      {/* Render as <span> because this card is wrapped by <Link> (avoid <a><button/></a> nesting) */}
                      <Button as="span" variant="primary" fullWidth className="mt-4">
                        Đặt chỗ ngay
                      </Button>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
