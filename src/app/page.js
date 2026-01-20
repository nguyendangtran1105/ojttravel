import { getTours } from '@/services/travelService';
import { ROUTES } from '@/utils/constants';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import Navbar from '@/components/layout/Navbar';

export default async function HomePage() {
  const tours = await getTours();

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <PopularTours tours={tours} />
        <Inspire />
      </main>
    </>
  );
}

function Hero() {
  return (
    <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80"
        alt="Tokyo gate"
        fill
        className="object-cover brightness-75"
        priority
      />
      <div className="relative z-10 h-full w-full bg-gradient-to-b from-black/60 via-black/40 to-black/70">
        <div className="container h-full flex flex-col justify-center px-4">
          <p className="text-orange-400 font-semibold text-xl md:text-4xl mb-2">TRAVEL</p>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-4">
            VISIT <br /> JAPAN
          </h1>
          <p className="text-slate-200 max-w-xl mb-6">
            Hãy khám phá hành trình ấn tượng và những trải nghiệm không thể quên.
          </p>
          <div className="flex gap-3">
            <Link href={ROUTES.BOOKING}>
              <Button as="span">Khám phá ngay</Button>
            </Link>
            <Button variant="ghost">Xem thêm</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PopularTours({ tours }) {
  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-6">
          <p className="text-slate-400 text-xs uppercase tracking-[0.2em]">qua tang chuong trinh</p>
          <h2 className="text-2xl font-black text-white mt-2">TOUR HIGHLIGHTS</h2>
        </div>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          {tours.map((tour) => (
            <Link
              key={tour.id}
              href={ROUTES.TOUR_DETAIL(tour.id)}
              className="group rounded-xl overflow-hidden border border-slate-800 bg-slate-900/40 hover:bg-slate-900/60 transition"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={tour.thumbnail || '/next.svg'}
                  alt={tour.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 space-y-1">
                <div className="text-xs text-orange-400 font-semibold">TOUR #{tour.id}</div>
                <div className="text-sm font-semibold text-white line-clamp-2">{tour.title}</div>
                <p className="text-xs text-slate-400 line-clamp-2">
                  {tour.description || 'Khám phá chuyến đi tuyệt vời.'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inspire() {
  return (
    <section className="section bg-gradient-to-b from-slate-900 via-slate-950 to-black">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <p className="text-orange-400 text-sm font-semibold">TRAVEL</p>
          <h3 className="text-3xl font-black text-white">TRAVEL AND INSPIRE YOUR LIFE</h3>
          <p className="text-slate-300 text-sm">
            Hãy tận hưởng những khoảnh khắc khó quên từ những hành trình đặc sắc và kỳ vĩ.
          </p>
          <a
            href="https://www.youtube.com/watch?v=h9Mtht-pHZo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-semibold transition-colors rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 bg-orange-500 hover:bg-orange-400 text-white focus:ring-orange-400 text-lg px-5 py-3"
          >
            Xem video
          </a>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80',
          ].map((src, i) => (
            <div key={i} className="relative aspect-video rounded-lg overflow-hidden border border-slate-800">
              <Image src={src} alt="Inspire" fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

