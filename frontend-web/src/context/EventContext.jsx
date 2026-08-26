import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const EventContext = createContext();

/** Platform-wide processing & facility fee applied to every ticket order. */
export const PLATFORM_FEE = 14.5;

export const INITIAL_EVENTS = [
  {
    id: 'tech-future-summit-24',
    title: "Tech Future Summit '24",
    subtitle: 'Connecting the next generation of builders, innovators, and leaders',
    category: 'Technology',
    date: 'Oct 24-26, 2024',
    startDate: '2024-10-24',
    time: '9:00 AM - 6:00 PM PST',
    location: 'Moscone Center, San Francisco, CA',
    isOnline: false,
    price: 199,
    capacity: 2000,
    registeredCount: 1740,
    bannerUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    description:
      'Join 2,000+ engineers, researchers, founders, and tech pioneers at the Moscone Center for three days of immersive keynotes, high-impact workshops, and executive networking sessions.',
    organizer: {
      name: 'FutureTech Global',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      role: 'Lead Community Organizer',
    },
    speakers: [
      {
        name: 'Dr. Evelyn Vance',
        title: 'VP of AI Research',
        org: 'DeepScale Labs',
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      },
      {
        name: 'Alex Rivera',
        title: 'Founder & CEO',
        org: 'QuantumCore',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      },
      {
        name: 'Samantha Wu',
        title: 'Chief Security Officer',
        org: 'CyberShield',
        img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
      },
    ],
  },
  {
    id: 'ai-ml-innovation-expo',
    title: 'AI & Machine Learning Expo 2024',
    subtitle: 'Frontier AI models, agentic workflows, and edge deployment architectures',
    category: 'AI & ML',
    date: 'Nov 12-14, 2024',
    startDate: '2024-11-12',
    time: '8:30 AM - 5:30 PM CST',
    location: 'Austin Convention Center, Austin, TX',
    isOnline: false,
    price: 149,
    capacity: 1500,
    registeredCount: 1320,
    bannerUrl:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    description:
      'Explore breakthroughs in generative models, foundation model fine-tuning, autonomous agent coordination, and specialized AI hardware accelerators.',
    organizer: {
      name: 'AI Innovators Alliance',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      role: 'Conference Director',
    },
    speakers: [
      {
        name: 'Prof. Liam Thorne',
        title: 'Director of Machine Intelligence',
        org: 'Stanford AI Lab',
        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      },
      {
        name: 'Elena Rostova',
        title: 'Principal Systems Architect',
        org: 'NeuralScale',
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
    ],
  },
  {
    id: 'web3-global-hackathon',
    title: 'Web3 Global Hackathon & Mixer',
    subtitle: '48-hour buildathon for decentralized apps, smart contracts & zero-knowledge proofs',
    category: 'Web3',
    date: 'Dec 05-07, 2024',
    startDate: '2024-12-05',
    time: '10:00 AM - 8:00 PM EST',
    location: 'Brooklyn Navy Yard, New York, NY',
    isOnline: false,
    price: 49,
    capacity: 800,
    registeredCount: 780,
    bannerUrl:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    description:
      'Compete for $100k in prize bounties, build real-world decentralized protocols, and network with leading venture funds and protocol founders.',
    organizer: {
      name: 'Decentralized Builders DAO',
      avatar:
        'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
      role: 'Ecosystem Lead',
    },
    speakers: [
      {
        name: 'Kavita Patel',
        title: 'ZK Cryptography Researcher',
        org: 'Ethereum Foundation',
        img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80',
      },
    ],
  },
  {
    id: 'design-systems-conf',
    title: 'Design Systems & UX World 2024',
    subtitle: 'Crafting scalable design tokens, accessible components, and micro-interactions',
    category: 'Design',
    date: 'Jan 18-19, 2025',
    startDate: '2025-01-18',
    time: '9:00 AM - 4:30 PM PST',
    location: 'Bell Harbor Conference Center, Seattle, WA',
    isOnline: false,
    price: 249,
    capacity: 600,
    registeredCount: 450,
    bannerUrl:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
    description:
      'The premier gathering for product designers, design engineers, and UX architects building high-craft multi-platform design ecosystems.',
    organizer: {
      name: 'Design Craft Society',
      avatar:
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      role: 'Head of Community',
    },
    speakers: [
      {
        name: 'Jordan Hayes',
        title: 'Design Director',
        org: 'Stitch Studio',
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      },
    ],
  },
  {
    id: 'greentech-climate-summit',
    title: 'GreenTech & Climate Innovation Summit',
    subtitle: 'Clean energy technologies, carbon capture systems, and sustainable computing',
    category: 'GreenTech',
    date: 'Feb 15-16, 2025',
    startDate: '2025-02-15',
    time: '8:00 AM - 5:00 PM EST',
    location: 'Hynes Convention Center, Boston, MA',
    isOnline: false,
    price: 99,
    capacity: 1000,
    registeredCount: 620,
    bannerUrl:
      'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    description:
      'Bringing together climate scientists, venture capital investors, and renewable hardware innovators driving sustainability forward.',
    organizer: {
      name: 'EcoVentures Network',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      role: 'Program Chair',
    },
    speakers: [],
  },
];

const INITIAL_TICKETS = [
  {
    id: 'TKT-892147',
    eventId: 'tech-future-summit-24',
    eventTitle: "Tech Future Summit '24",
    eventDate: 'Oct 24-26, 2024',
    eventTime: '9:00 AM - 6:00 PM PST',
    eventLocation: 'Moscone Center, San Francisco, CA',
    tier: 'General Admission',
    quantity: 1,
    totalPrice: 213.5,
    attendeeName: 'Alex Johnson',
    attendeeEmail: 'alex.johnson@example.com',
    qrHash: 'EVZ-TFS24-892147-AUTH',
    purchaseDate: '2024-10-15T14:23:00.000Z',
    status: 'Confirmed',
  },
];

const DEFAULT_USER = {
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  role: 'Senior Product Engineer',
  company: 'Nexus Innovations',
  avatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuARSFSolZFJo3ynTA4XJ2ZCit7173QonSQDvhIjWVasimZ34BA5if5fvap3yE1lv79JCGQPXYIZrox_gXXQKxTrdO92GKJuGUoec7lL6F8ipeo_V5lmkChbL7Vo1NOJioffPFMRlSEOaTpEH0MpEa1CE9VDHOzw4gMc9E_-6oYH8zo6nNNq6W4M3FlJk_kFIbTyBVdk3ID2reMVcS8DqVzJqb7OS6blhYM1qzc282E9GQ6OLj1P6dEt',
};

export function EventProvider({ children }) {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('evenzy_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('evenzy_tickets');
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  const [waitlist, setWaitlist] = useState(() => {
    const saved = localStorage.getItem('evenzy_waitlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [toast, setToast] = useState(null);

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('evenzy_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  useEffect(() => {
    localStorage.setItem('evenzy_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('evenzy_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('evenzy_waitlist', JSON.stringify(waitlist));
  }, [waitlist]);

  useEffect(() => {
    localStorage.setItem('evenzy_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const addEvent = (newEvent) => {
    const id = newEvent.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.floor(100 + Math.random() * 900);
    const eventWithDefaults = {
      id,
      registeredCount: 0,
      speakers: [],
      organizer: {
        name: currentUser.name,
        avatar: currentUser.avatar,
        role: 'Event Host',
      },
      ...newEvent,
    };
    setEvents((prev) => [eventWithDefaults, ...prev]);
    showToast(`"${newEvent.title}" published successfully!`);
    return eventWithDefaults;
  };

  const reserveTicket = ({ event, quantity, tier = 'General Admission', attendeeName, attendeeEmail }) => {
    // --- Capacity check ---
    const currentEvent = events.find((e) => e.id === event.id) || event;
    const available = (currentEvent.capacity || 1000) - (currentEvent.registeredCount || 0);

    if (available <= 0) {
      // Event is full — add to waitlist
      const waitlistEntry = {
        id: `WL-${Date.now()}`,
        eventId: event.id,
        eventTitle: event.title,
        attendeeName: attendeeName || currentUser.name,
        attendeeEmail: attendeeEmail || currentUser.email,
        quantity,
        tier,
        joinedAt: new Date().toISOString(),
      };
      setWaitlist((prev) => [...prev, waitlistEntry]);
      showToast(`${event.title} is sold out. You've been added to the waitlist!`, 'info');
      return { ...waitlistEntry, status: 'Waitlisted' };
    }

    if (quantity > available) {
      showToast(`Only ${available} seat${available === 1 ? '' : 's'} remaining. Please reduce your quantity.`, 'error');
      return null;
    }

    const ticketId = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;
    const qrHash = `EVZ-${event.id.slice(0, 5).toUpperCase()}-${ticketId}-VALID`;
    const subtotal = (event.price || 0) * quantity;
    const totalPrice = subtotal + PLATFORM_FEE;

    const newTicket = {
      id: ticketId,
      eventId: event.id,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time || '9:00 AM - 5:00 PM',
      eventLocation: event.location,
      tier,
      quantity,
      totalPrice,
      attendeeName: attendeeName || currentUser.name,
      attendeeEmail: attendeeEmail || currentUser.email,
      qrHash,
      purchaseDate: new Date().toISOString(),
      status: 'Confirmed',
    };

    setTickets((prev) => [newTicket, ...prev]);

    // Increment registeredCount for the event
    setEvents((prev) =>
      prev.map((e) =>
        e.id === event.id ? { ...e, registeredCount: (e.registeredCount || 0) + quantity } : e
      )
    );

    showToast(`Successfully registered for ${event.title}!`);
    return newTicket;
  };

  const cancelTicket = (ticketId) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) return;

    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
    setEvents((prev) =>
      prev.map((e) =>
        e.id === ticket.eventId
          ? { ...e, registeredCount: Math.max(0, (e.registeredCount || 0) - ticket.quantity) }
          : e
      )
    );

    // Auto-upgrade waitlisted users when a spot opens
    const nextInLine = waitlist.find((w) => w.eventId === ticket.eventId);
    if (nextInLine) {
      setWaitlist((prev) => prev.filter((w) => w.id !== nextInLine.id));
      showToast(`Ticket ${ticketId} cancelled. ${nextInLine.attendeeName} has been promoted from the waitlist!`, 'info');
    } else {
      showToast(`Ticket ${ticketId} cancelled.`, 'info');
    }
  };

  const editEvent = (eventId, updates) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, ...updates } : e))
    );
    showToast('Event updated successfully!');
  };

  const deleteEvent = (eventId) => {
    const event = events.find((e) => e.id === eventId);
    if (!event) return;

    // Remove associated tickets
    setTickets((prev) => prev.filter((t) => t.eventId !== eventId));
    // Remove associated waitlist entries
    setWaitlist((prev) => prev.filter((w) => w.eventId !== eventId));
    // Remove the event
    setEvents((prev) => prev.filter((e) => e.id !== eventId));
    showToast(`"${event.title}" has been deleted.`, 'info');
  };

  return (
    <EventContext.Provider
      value={{
        events,
        tickets,
        waitlist,
        currentUser,
        setCurrentUser,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        addEvent,
        editEvent,
        deleteEvent,
        reserveTicket,
        cancelTicket,
        toast,
        showToast,
        clearToast,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEvents must be used within an EventProvider');
  }
  return context;
}
