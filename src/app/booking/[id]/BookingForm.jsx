'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { ROUTES } from '@/utils/constants';

// Format VND currency
function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
}

export default function BookingForm({ destination }) {
  const router = useRouter();
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [guests, setGuests] = useState(1);

  const totalPrice = selectedPrice ? selectedPrice.price * guests : 0;

  const handleBooking = () => {
    if (!selectedPrice) {
      alert('Vui lòng chọn gói giá!');
      return;
    }
    alert(`Đặt chỗ thành công!\n${destination.name} - ${selectedPrice.name}\nSố khách: ${guests}\nTổng tiền: ${formatVND(totalPrice)}`);
    router.push(ROUTES.BOOKING);
  };

  return (
    <Card className="p-6">
      <h2 className="text-xl font-black text-white mb-6">Chọn gói giá</h2>
      <div className="space-y-3 mb-6">
        {destination.priceOptions.map((option) => (
          <button
            key={option.id}
            onClick={() => setSelectedPrice(option)}
            className={`w-full text-left p-4 rounded-lg border-2 transition ${
              selectedPrice?.id === option.id
                ? 'border-orange-400 bg-orange-400/10'
                : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-white mb-1">{option.name}</h3>
                <p className="text-sm text-slate-400">{option.duration}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-orange-400">{formatVND(option.price)}</p>
                <p className="text-xs text-slate-400">/ người</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mb-6">
        <Input
          label="Số lượng khách"
          type="number"
          name="guests"
          value={guests}
          onChange={(e) => setGuests(Math.max(1, parseInt(e.target.value) || 1))}
          min="1"
          required
        />
      </div>

      {selectedPrice && (
        <div className="mb-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-300">Giá gói ({selectedPrice.name})</span>
            <span className="text-white font-semibold">{formatVND(selectedPrice.price)}</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-300">Số khách</span>
            <span className="text-white font-semibold">{guests}</span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-700">
            <span className="text-lg font-black text-white">Tổng cộng</span>
            <span className="text-2xl font-black text-orange-400">{formatVND(totalPrice)}</span>
          </div>
        </div>
      )}

      <Button variant="primary" fullWidth size="lg" onClick={handleBooking} disabled={!selectedPrice}>
        Xác nhận đặt chỗ
      </Button>
    </Card>
  );
}
