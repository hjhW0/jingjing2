import { motion } from 'motion/react';
import { Camera, Train } from '@phosphor-icons/react';

export default function TicketLedger({ tickets, onOpenPhoto }) {
  return (
    <section
      id="tickets"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[var(--line-subtle)]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            跨城车票存根夹
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-secondary)]">
            每次买好车票就开始倒数见面的日子，这些存根替我们记着每一程奔赴。
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tickets.map((ticket, idx) => (
            <motion.article
              key={ticket.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ticket-stub rounded-[8px] overflow-hidden"
            >
              <span className="ticket-notch-left" aria-hidden="true" />
              <span className="ticket-notch-right" aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-12">
                {/* 主票面 */}
                <div className="sm:col-span-8 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[var(--accent)] inline-flex items-center gap-1.5">
                      <Train size={14} />
                      {ticket.code}
                    </span>
                    <span className="text-xs text-[var(--ink-muted)]">
                      {ticket.type}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-[var(--ink-primary)] tracking-tight">
                    {ticket.city}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--ink-secondary)]">
                    {ticket.subtitle}
                  </p>

                  <p className="mt-3.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {ticket.memory}
                  </p>
                </div>

                {/* 虚线分隔副券 */}
                <div className="sm:col-span-4 border-t sm:border-t-0 sm:border-l border-dashed border-[var(--line-strong)] bg-[var(--bg-canvas)]/65 p-5 flex sm:flex-col justify-between items-center sm:items-start gap-4">
                  <div>
                    <p className="font-mono text-xs tabular-nums text-[var(--ink-primary)] font-medium">
                      {ticket.date}
                    </p>
                    <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                      {ticket.seat}
                    </p>
                    <span className="mt-3 inline-block font-mono text-[10px] tracking-[0.14em] px-2 py-0.5 rounded-[4px] border border-[var(--seal)] text-[var(--seal)] -rotate-3">
                      已乘 · VERIFIED
                    </span>
                  </div>

                  {ticket.linkedPhotoId && (
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(ticket.linkedPhotoId)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
                    >
                      <Camera size={14} />
                      <span>看那天合照</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
