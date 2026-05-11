'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';

export default function BookingWidget({ trek }) {
  const { user } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    booking_date: '',
    num_travelers: 1,
    special_requests: '',
    emergency_contact: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const price = trek.discount_price || trek.price;
  const total = price * form.num_travelers;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return router.push('/login');

    setLoading(true);
    setError('');
    try {
      await api.post('/bookings', { trek_id: trek.id, ...form });
      setSuccess('🎉 Booking confirmed! Check My Bookings for details.');
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border-2 border-emerald-100 rounded-2xl shadow-lg p-6 sticky top-20">
      <div className="mb-6">
        {trek.discount_price && (
          <span className="text-gray-400 line-through text-lg">${trek.price}</span>
        )}
        <div className="text-4xl font-extrabold text-emerald-700">
          ${price}
          <span className="text-base font-normal text-gray-500"> /person</span>
        </div>
      </div>

      {success ? (
        <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-center font-medium">
          {success}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Trek Start Date
            </label>
            <input
              type="date"
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={form.booking_date}
              onChange={e => setForm(f => ({ ...f, booking_date: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Number of Travelers
            </label>
            <input
              type="number"
              min="1"
              max={trek.max_group_size}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={form.num_travelers}
              onChange={e => setForm(f => ({ ...f, num_travelers: parseInt(e.target.value) }))}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Emergency Contact
            </label>
            <input
              type="text"
              placeholder="Name & phone number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={form.emergency_contact}
              onChange={e => setForm(f => ({ ...f, emergency_contact: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Special Requests (optional)
            </label>
            <textarea
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={form.special_requests}
              onChange={e => setForm(f => ({ ...f, special_requests: e.target.value }))}
            />
          </div>

          {/* Price Breakdown */}
          <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1">
            <div className="flex justify-between text-gray-600">
              <span>${price} × {form.num_travelers} person(s)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-base pt-1 border-t">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 px-4 py-2 rounded-lg">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-xl transition text-lg"
          >
            {loading ? 'Booking...' : user ? 'Book Now' : 'Login to Book'}
          </button>

          <p className="text-center text-xs text-gray-400">
            No payment required now. We'll contact you to confirm.
          </p>
        </form>
      )}
    </div>
  );
}