import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Clock, CheckCircle2, Flame } from 'lucide-react';

type TicketStatus = 'QUEUED' | 'PREPARING' | 'READY';

interface QueueTicket {
  id: string;
  item: string;
  price: number;
  status: TicketStatus;
}

const MENU_ITEMS = [
  { name: 'Cold Coffee', price: 60 },
  { name: 'Peri-Peri Fries', price: 80 },
  { name: 'Club Sandwich', price: 95 },
] as const;

const INITIAL_TICKETS: QueueTicket[] = [
  { id: '#ZK-204', item: 'Club Sandwich', price: 95, status: 'READY' },
  { id: '#ZK-205', item: 'Cold Coffee', price: 60, status: 'PREPARING' },
];

const ZorkoQueueSandbox: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<(typeof MENU_ITEMS)[number]>(MENU_ITEMS[0]);
  const [tickets, setTickets] = useState<QueueTicket[]>(INITIAL_TICKETS);
  const [nextToken, setNextToken] = useState(206);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const placeMockOrder = () => {
    const ticketId = `#ZK-${nextToken}`;
    setNextToken((n) => n + 1);

    const created: QueueTicket = {
      id: ticketId,
      item: selectedItem.name,
      price: selectedItem.price,
      status: 'QUEUED',
    };

    setTickets((prev) => [created, ...prev].slice(0, 4));

    const prepTimer = window.setTimeout(() => {
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? { ...t, status: 'PREPARING' } : t))
      );
    }, 1200);

    const readyTimer = window.setTimeout(() => {
      setTickets((prev) =>
        prev.map((t) => (t.id === ticketId ? { ...t, status: 'READY' } : t))
      );
    }, 3000);

    timersRef.current.push(prepTimer, readyTimer);
  };

  const activeCount = tickets.filter((t) => t.status !== 'READY').length;

  return (
    <div className="rounded-2xl bg-black/80 border border-white/10 p-4 md:p-5 space-y-4">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-zinc-400">KITCHEN QUEUE SIMULATOR</span>
        <span className="text-emerald-400">{activeCount} ACTIVE IN QUEUE</span>
      </div>

      {/* Menu Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {MENU_ITEMS.map((item) => {
          const isSelected = selectedItem.name === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`px-2.5 py-2 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-white text-black border-white font-semibold'
                  : 'bg-white/[0.03] text-zinc-300 border-white/10 hover:border-white/25'
              }`}
            >
              <div className="text-[11px] truncate">{item.name}</div>
              <div className={`text-[10px] font-mono ${isSelected ? 'text-zinc-700' : 'text-zinc-500'}`}>
                ₹{item.price}
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={placeMockOrder}
        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold transition-colors"
      >
        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Place Mock Order ({selectedItem.name})</span>
      </button>

      {/* Live Queue Stream */}
      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {tickets.map((ticket) => (
            <motion.div
              key={ticket.id}
              layout
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex items-center justify-between px-3 py-2 rounded-xl bg-zinc-950 border border-white/10 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-zinc-500">{ticket.id}</span>
                <span className="text-zinc-200 truncate">{ticket.item}</span>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono border shrink-0 ${
                  ticket.status === 'READY'
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    : ticket.status === 'PREPARING'
                      ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      : 'bg-white/10 text-zinc-300 border-white/15'
                }`}
              >
                {ticket.status === 'READY' ? (
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                ) : ticket.status === 'PREPARING' ? (
                  <Flame className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Clock className="w-3 h-3" aria-hidden="true" />
                )}
                {ticket.status}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ZorkoQueueSandbox;
