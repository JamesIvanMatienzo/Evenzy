import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useEvents } from '../context/EventContext';

const PRESET_BANNERS = [
  {
    name: 'Tech Conference',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'AI & Robotics',
    url: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Coding Hackathon',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Design & UX',
    url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Sustainability',
    url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function CreateEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    category: 'Technology',
    date: '',
    time: '9:00 AM - 5:00 PM',
    location: '',
    isOnline: false,
    price: 0,
    capacity: 500,
    bannerUrl: PRESET_BANNERS[0].url,
    description: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const created = addEvent({
      ...formData,
      price: Number(formData.price) || 0,
      capacity: Number(formData.capacity) || 500,
    });

    navigate(`/event/${created.id}`);
  };

  return (
    <div className="min-w-0 bg-surface font-inter text-on-surface text-body-md min-h-screen flex flex-col">
      <Header />

      <main className="pt-20 flex-1">
        <section className="bg-surface-container-low py-10 px-4 md:px-margin-desktop border-b border-outline-variant/30">
          <div className="max-w-container-max mx-auto">
            <span className="text-label-caps text-secondary font-bold uppercase tracking-wider">
              Host Studio
            </span>
            <h1 className="text-display-lg-mobile md:text-display-lg font-extrabold text-on-surface mt-1">
              Create a New Event
            </h1>
            <p className="text-body-md text-on-surface-variant max-w-2xl mt-2">
              Set up your event listing, configure ticketing tiers, establish strict capacity limits, and start accepting registrations.
            </p>
          </div>
        </section>

        <section className="max-w-container-max mx-auto px-4 md:px-margin-desktop py-12">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left: Form */}
            <form onSubmit={handleSubmit} className="w-full lg:w-[65%] flex flex-col gap-8">
              {/* Basic Information */}
              <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 border border-outline-variant/30 shadow-sm flex flex-col gap-6">
                <h2 className="text-headline-md font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">edit_note</span>
                  Event Basics
                </h2>

                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    placeholder="e.g. NextGen Web &amp; AI Summit 2025"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                    Short Subtitle / Tagline
                  </label>
                  <input
                    type="text"
                    name="subtitle"
                    placeholder="A brief one-line description of the theme or mission"
                    value={formData.subtitle}
                    onChange={handleChange}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                    >
                      <option value="Technology">Technology</option>
                      <option value="AI & ML">AI &amp; ML</option>
                      <option value="Web3">Web3</option>
                      <option value="Design">Design</option>
                      <option value="GreenTech">GreenTech</option>
                      <option value="CyberSecurity">CyberSecurity</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                      Date Format
                    </label>
                    <input
                      type="text"
                      name="date"
                      required
                      placeholder="e.g. Nov 15-17, 2025"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                      Time Schedule
                    </label>
                    <input
                      type="text"
                      name="time"
                      placeholder="e.g. 9:00 AM - 6:00 PM PST"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                      Venue Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      placeholder="e.g. Convention Center, San Francisco, CA"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Ticketing & Capacity */}
              <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 border border-outline-variant/30 shadow-sm flex flex-col gap-6">
                <h2 className="text-headline-md font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">confirmation_number</span>
                  Ticketing &amp; Capacity
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                      Ticket Price ($ USD, 0 for Free)
                    </label>
                    <input
                      type="number"
                      name="price"
                      min="0"
                      value={formData.price}
                      onChange={handleChange}
                      className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                      Maximum Capacity Limit
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      min="1"
                      value={formData.capacity}
                      onChange={handleChange}
                      className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Banner & Description */}
              <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-8 border border-outline-variant/30 shadow-sm flex flex-col gap-6">
                <h2 className="text-headline-md font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">image</span>
                  Banner &amp; Description
                </h2>

                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                    Choose Preset Banner or Custom Image URL
                  </label>
                  <div className="flex gap-2 flex-wrap mb-3">
                    {PRESET_BANNERS.map((preset) => (
                      <button
                        key={preset.name}
                        type="button"
                        onClick={() => setFormData((p) => ({ ...p, bannerUrl: preset.url }))}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                          formData.bannerUrl === preset.url
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'bg-surface-container-low border-outline-variant/50 text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {preset.name}
                      </button>
                    ))}
                  </div>
                  <input
                    type="url"
                    name="bannerUrl"
                    placeholder="https://..."
                    value={formData.bannerUrl}
                    onChange={handleChange}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                    Event Description
                  </label>
                  <textarea
                    name="description"
                    rows="5"
                    required
                    placeholder="Provide detailed information about the schedule, keynote speakers, topics, and venue logistics..."
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full bg-surface-container-low border border-outline-variant/50 rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
              </div>

              {/* Publish Action */}
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-bold hover:bg-secondary-container shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-base flex-1 sm:flex-initial"
                >
                  <span className="material-symbols-outlined text-base">publish</span>
                  <span>Publish Event</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/discover')}
                  className="px-6 py-4 rounded-xl border border-outline-variant text-on-surface hover:bg-surface-container font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>

            {/* Right: Sticky Live Preview */}
            <div className="w-full lg:w-[35%] sticky top-28">
              <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/30 shadow-xl flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-outline flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Live Card Preview
                  </span>
                  <span className="text-xs bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full">
                    {formData.category}
                  </span>
                </div>

                {/* Card */}
                <div className="rounded-2xl overflow-hidden border border-outline-variant/30 bg-surface shadow-sm">
                  <div className="h-40 w-full relative bg-surface-container">
                    {formData.bannerUrl ? (
                      <img
                        src={formData.bannerUrl}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-outline">
                        No image
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white/95 text-on-surface font-extrabold text-xs px-2.5 py-1 rounded-lg shadow">
                      {formData.price == 0 ? 'Free' : `$${formData.price}`}
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-2">
                    <h4 className="font-bold text-on-surface text-base line-clamp-1">
                      {formData.title || 'Your Event Title Will Appear Here'}
                    </h4>
                    <p className="text-xs text-on-surface-variant line-clamp-2">
                      {formData.subtitle || formData.description || 'Add a description to summarize your event for prospective attendees.'}
                    </p>

                    <div className="text-[11px] text-on-surface-variant/80 flex flex-col gap-1 border-t border-outline-variant/20 pt-2 mt-1">
                      <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-xs text-primary">calendar_today</span>
                        <span>{formData.date || 'TBD'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="material-symbols-outlined text-xs text-outline">location_on</span>
                        <span className="truncate">{formData.location || 'Location not specified'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-outline text-center">
                  This card preview dynamically updates as you fill in the form above.
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
