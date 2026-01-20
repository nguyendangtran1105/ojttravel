'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* HERO (must be normal-flow; only background layers are absolute) */}
        <section className="relative w-full h-[80vh] overflow-hidden">
          {/* Split background like the reference (left light gutter + right photo) */}
          <div className="absolute inset-0 grid grid-cols-12">
            <div className="col-span-4 bg-slate-100" />
            <div
              className="col-span-8 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://www.qantas.com/content/dam/travelinsider/images/explore/asia/japan/best-things-to-do-see-in-kyoto-gion-bamboo-forest-more/gion-cherry-blossom-kyoto-japan.jpg')",
              }}
            />
          </div>

          {/* Optional very subtle tint over the photo side */}
          <div className="absolute inset-0 grid grid-cols-12 pointer-events-none">
            <div className="col-span-4" />
            <div className="col-span-8 bg-black/10" />
          </div>

          {/* CONTACT panel */}
          <div className="relative z-10 container px-4 py-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="relative"
            >
              <div className="bg-white shadow-2xl border border-slate-200 max-w-4xl">
                <div className="px-10 py-12 md:px-14 md:py-14">
                  <h1 className="text-5xl md:text-6xl tracking-[0.18em] text-slate-800 font-light">
                    CONTACT
                  </h1>
                  <div className="mt-6 h-px w-44 bg-slate-400/70" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CONTACT FORM (separate section; starts after hero; no overlap) */}
        <section className="relative z-10 w-full mt-24 pb-14">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
              className="mx-auto max-w-3xl"
            >
              <Card className="p-6 md:p-8">
                <h2 className="text-xl font-black text-white mb-6">Send us a message</h2>

                <form
                  className="grid gap-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert('Message sent (demo)');
                  }}
                >
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input label="Full name" name="name" placeholder="Your name" required />
                    <Input label="Email" name="email" type="email" placeholder="you@example.com" required />
                  </div>

                  <Input label="Subject" name="subject" placeholder="How can we help?" required />

                  <div className="space-y-1.5 text-sm text-slate-200">
                    <label className="block font-semibold text-slate-100">Message</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Write your message..."
                      className="w-full rounded-md border border-slate-600 bg-slate-900/70 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400"
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary" size="lg" fullWidth>
                      Send message
                    </Button>
                  </div>
                </form>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

