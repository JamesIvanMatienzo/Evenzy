import React, { useState, useRef, useEffect } from 'react';

const SARAH_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDwnhAIPn-MPg8figUbJaBmo7rDzb6gW19qczbN_-CWPeuXiR9dl8nCu325-Rf-rGOgwP5jWNplueACDubC9BiDGc5Hpw9zYnqXujVfDpmPeNO3m3fbnJF0M9qul_phZGxbJE-qFYf241eLzhYCROh3XvyveSOkmoth4kO5kn-uNBgcvlMW8s2z64HIbSfPXgfAmghVuq8qTgsMqU-jD87i684le61lwRIsA3CIreZzfWbiRJfdWNfJ';

const PROFILE_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuARSFSolZFJo3ynTA4XJ2ZCit7173QonSQDvhIjWVasimZ34BA5if5fvap3yE1lv79JCGQPXYIZrox_gXXQKxTrdO92GKJuGUoec7lL6F8ipeo_V5lmkChbL7Vo1NOJioffPFMRlSEOaTpEH0MpEa1CE9VDHOzw4gMc9E_-6oYH8zo6nNNq6W4M3FlJk_kFIbTyBVdk3ID2reMVcS8DqVzJqb7OS6blhYM1qzc282E9GQ6OLj1P6dEt';

const MARCUS_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD-u3M25T4z8VtST8AY9phtzW1uRkOzpa6DMVmkVUukx1fEpQSMNNPEbO6LnDbqQxy7nJR78bPvfJ_M3aLRvn5yLIhfpUO_WCgyxTuESvFqaEBUYaFjM44eEW-e9UTte-TtXWc3D8zcNgZNCLMcjFc6bSHepuWnTaGCth8MlFdYIy-6fPFwbYIN65BI0LShZVpUjfaMkNr5RO9oAznB5SW8fTVXQA9eSJ1NuH4r-cyVgWl80MR1bJ-S';

const INITIAL_MESSAGES = [
  {
    id: 1,
    user: 'Sarah J.',
    avatar: SARAH_IMG,
    time: '10:42 AM',
    text: "Is anyone organizing a meetup for Web3 developers on Day 1?",
    isOwn: false,
  },
  {
    id: 2,
    user: 'You',
    avatar: PROFILE_IMG,
    time: '10:45 AM',
    text: "Yes! Check the 'Side Events' tab. There's a mixer at 6 PM near the venue.",
    isOwn: true,
  },
  {
    id: 3,
    user: 'Marcus T.',
    avatar: MARCUS_IMG,
    time: '11:02 AM',
    text: "Can't wait for Dr. Chen's keynote on quantum scaling.",
    isOwn: false,
  },
];

function ChatBubble({ message }) {
  if (message.isOwn) {
    return (
      <div className="flex gap-4 flex-row-reverse">
        <img
          alt="Your Profile"
          className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm"
          src={message.avatar}
        />
        <div className="flex flex-col gap-1 items-end">
          <div className="flex items-baseline gap-2 flex-row-reverse">
            <span className="text-table-header text-on-surface">
              {message.user}
            </span>
            <span className="text-xs text-on-surface-variant/60">
              {message.time}
            </span>
          </div>
          <div className="bg-primary text-on-primary px-4 py-3 rounded-2xl rounded-tr-sm text-body-md shadow-sm">
            {message.text}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4">
      <img
        className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm"
        src={message.avatar}
        alt={message.user}
      />
      <div className="flex flex-col gap-1 items-start">
        <div className="flex items-baseline gap-2">
          <span className="text-table-header text-on-surface">
            {message.user}
          </span>
          <span className="text-xs text-on-surface-variant/60">
            {message.time}
          </span>
        </div>
        <div className="bg-surface-variant text-on-surface-variant px-4 py-3 rounded-2xl rounded-tl-sm text-body-md shadow-sm">
          {message.text}
        </div>
      </div>
    </div>
  );
}

export default function CommunityHub() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        user: 'You',
        avatar: PROFILE_IMG,
        time: timeStr,
        text: inputValue.trim(),
        isOwn: true,
      },
    ]);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section className="bg-surface-container-low rounded-3xl p-6 md:p-10 flex flex-col gap-8 shadow-sm">
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h2 className="text-headline-md text-on-surface">Community Hub</h2>
          <p className="text-body-md text-on-surface-variant mt-2">
            Connect with attendees before the event.
          </p>
        </div>
        <span className="bg-secondary-container/20 text-secondary px-3 py-1 rounded-md text-label-caps font-bold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
          142 Online
        </span>
      </div>

      {/* Chat window */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-inner h-[350px] flex flex-col overflow-hidden">
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6"
        >
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} />
          ))}
        </div>

        {/* Input bar */}
        <div className="p-4 bg-surface-container/50 relative before:absolute before:top-0 before:left-0 before:w-full before:h-[1px] before:bg-outline-variant/30">
          <div className="relative">
            <input
              className="w-full bg-surface-container-lowest rounded-full py-3 pl-6 pr-14 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none shadow-sm focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="Type a message..."
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors shadow-sm"
            >
              <span
                className="material-symbols-outlined text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                send
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
