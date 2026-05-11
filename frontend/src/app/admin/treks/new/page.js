'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const difficulties = ['easy','moderate','challenging','extreme'];
const regions = ['Everest','Annapurna','Langtang','Manaslu','Mustang','Other'];

export default function NewTrekPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: '', slug: '', description: '', region: '',
    difficulty: 'moderate', duration_days: '', max_altitude: '',
    price: '', discount_price: '', max_group_size: 12,
    is_featured: false, meta_title: '', meta_description: '',
    highlights: ''
  });
  const [images, setImages] = useState([]);        // files selected
  const [coverIndex, setCoverIndex] = useState(0); // which image is cover
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-generate slug from title
  const handleTitleChange = (e) => {
    const title = e.target.value;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setForm(f => ({ ...f, title, slug }));
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    setLoading(true);
    setError('');
  
    try {
      // Step 1: Create the trek
      const trekRes = await api.post('/treks', {
        ...form,
        duration_days:  parseInt(form.duration_days),
        max_altitude:   form.max_altitude  ? parseInt(form.max_altitude)   : null,
        price:          parseFloat(form.price),
        discount_price: form.discount_price ? parseFloat(form.discount_price) : null,
        highlights:     form.highlights
          ? form.highlights.split('\n').filter(Boolean)
          : null,
      });
  
      const trekId = trekRes.data.data.id;
  
      // Step 2: Upload each image — one at a time
      for (let i = 0; i < images.length; i++) {
        // ✅ Bug 5 fix — create fresh FormData per image
        // do NOT set Content-Type header — let axios handle it
        const formData = new FormData();
        formData.append('image',      images[i]);           // field name MUST be 'image'
        formData.append('is_cover',   i === coverIndex ? 'true' : 'false');
        formData.append('sort_order', String(i));
        formData.append('caption',    images[i].name);
  
        await api.post(`/images/trek/${trekId}`, formData);
        // ✅ No manual Content-Type header — api.js interceptor handles it
      }
  
      router.push('/admin/treks');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create trek.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   setError('');

  //   try {
  //     // Step 1: Create the trek
  //     const trekRes = await api.post('/treks', {
  //       ...form,
  //       duration_days: parseInt(form.duration_days),
  //       max_altitude:  form.max_altitude ? parseInt(form.max_altitude) : null,
  //       price:         parseFloat(form.price),
  //       discount_price: form.discount_price ? parseFloat(form.discount_price) : null,
  //       highlights:    form.highlights
  //                        ? form.highlights.split('\n').filter(Boolean)
  //                        : null
  //     });

  //     const trekId = trekRes.data.data.id;

  //     // Step 2: Upload each image to Cloudinary via our API
  //     for (let i = 0; i < images.length; i++) {
  //       const formData = new FormData();
  //       formData.append('image', images[i]);
  //       formData.append('is_cover', i === coverIndex ? 'true' : 'false');
  //       formData.append('sort_order', i);
  //       formData.append('caption', images[i].name);

  //       await api.post(`/images/trek/${trekId}`, formData, {
  //         headers: { 'Content-Type': 'multipart/form-data' }
  //       });
  //     }

  //     router.push('/admin/treks');
  //   } catch (err) {
  //     setError(err.response?.data?.message || 'Failed to create trek.');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Add New Trek</h1>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl mb-6">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Basic Info */}
        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">Basic Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Trek Title *</label>
              <input
                type="text" required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.title}
                onChange={handleTitleChange}
                placeholder="e.g. Everest Base Camp Trek"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">URL Slug *</label>
              <input
                type="text" required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-gray-50"
                value={form.slug}
                onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                placeholder="auto-generated from title"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Region *</label>
              <select
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.region}
                onChange={e => setForm(f => ({ ...f, region: e.target.value }))}
              >
                <option value="">Select Region</option>
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Difficulty *</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.difficulty}
                onChange={e => setForm(f => ({ ...f, difficulty: e.target.value }))}
              >
                {difficulties.map(d => (
                  <option key={d} value={d} className="capitalize">{d.charAt(0).toUpperCase()+d.slice(1)}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Duration (days) *</label>
              <input
                type="number" required min="1"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.duration_days}
                onChange={e => setForm(f => ({ ...f, duration_days: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Max Altitude (m)</label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.max_altitude}
                onChange={e => setForm(f => ({ ...f, max_altitude: e.target.value }))}
                placeholder="e.g. 5364"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Price (USD) *</label>
              <input
                type="number" required min="0" step="0.01"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.price}
                onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Discounted Price (optional)</label>
              <input
                type="number" min="0" step="0.01"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.discount_price}
                onChange={e => setForm(f => ({ ...f, discount_price: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Max Group Size</label>
              <input
                type="number" min="1"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                value={form.max_group_size}
                onChange={e => setForm(f => ({ ...f, max_group_size: e.target.value }))}
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox" id="featured"
                className="w-4 h-4 text-emerald-600"
                checked={form.is_featured}
                onChange={e => setForm(f => ({ ...f, is_featured: e.target.checked }))}
              />
              <label htmlFor="featured" className="text-sm font-semibold text-gray-700">
                Feature this trek on homepage
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description *</label>
            <textarea
              required rows={5}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Full description of the trek..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Highlights <span className="text-gray-400 font-normal">(one per line)</span>
            </label>
            <textarea
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={form.highlights}
              onChange={e => setForm(f => ({ ...f, highlights: e.target.value }))}
              placeholder={"Stand at Everest Base Camp 5,364m\nVisit Tengboche Monastery\nCross Cho La Pass"}
            />
          </div>
        </div>

        {/* Images — uploaded to Cloudinary */}
        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">
            Trek Images <span className="text-gray-400 font-normal text-sm">(uploaded to Cloudinary)</span>
          </h2>

          <input
            type="file"
            accept="image/*"
            multiple
            className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-center text-gray-500 cursor-pointer hover:border-emerald-400 transition"
            onChange={e => setImages(Array.from(e.target.files))}
          />

          {images.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              {images.map((file, i) => (
                <div
                  key={i}
                  className={`relative rounded-xl overflow-hidden border-2 cursor-pointer transition ${
                    i === coverIndex ? 'border-emerald-500' : 'border-gray-200 hover:border-emerald-300'
                  }`}
                  onClick={() => setCoverIndex(i)}
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt={file.name}
                    className="w-full h-28 object-cover"
                  />
                  {i === coverIndex && (
                    <span className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      Cover
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
          {images.length > 0 && (
            <p className="text-xs text-gray-400">Click an image to set it as the cover photo.</p>
          )}
        </div>

        {/* SEO */}
        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-bold text-gray-900 border-b pb-3">SEO Settings</h2>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Meta Title <span className="text-gray-400 font-normal">(60 chars ideal)</span>
            </label>
            <input
              type="text" maxLength={70}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={form.meta_title}
              onChange={e => setForm(f => ({ ...f, meta_title: e.target.value }))}
              placeholder={`${form.title} | Himalaya Treks`}
            />
            <p className="text-xs text-gray-400 mt-1">{form.meta_title.length}/70 characters</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Meta Description <span className="text-gray-400 font-normal">(160 chars ideal)</span>
            </label>
            <textarea
              rows={3} maxLength={170}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              value={form.meta_description}
              onChange={e => setForm(f => ({ ...f, meta_description: e.target.value }))}
              placeholder="Compelling description that appears in Google search results..."
            />
            <p className="text-xs text-gray-400 mt-1">{form.meta_description.length}/170 characters</p>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4">
          <button
            type="submit" disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-bold px-10 py-4 rounded-xl transition text-lg"
          >
            {loading ? 'Creating & Uploading...' : 'Create Trek'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/treks')}
            className="text-gray-500 hover:text-gray-700 font-medium px-6 py-4"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}