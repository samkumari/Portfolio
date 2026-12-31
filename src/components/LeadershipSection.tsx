"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Code2,
  Compass,
  Handshake,
  MapPin,
  Users,
} from "lucide-react";
import { portfolioConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";

const respIcons = [Compass, Code2, BookOpen, Users, Handshake];

export function LeadershipSection() {
  const { leadership } = portfolioConfig;
  const photos = leadership.photos.filter((p) => Boolean(p.imageUrl));

  return (
    <section
      id="leadership"
      className="relative py-24 sm:py-32 bg-gradient-to-b from-[#F1EDF9] via-[#E6E0F8]/55 to-[var(--bg-primary)] dark:from-[#1B1526] dark:via-[#221A30]/70 dark:to-[var(--bg-primary)] border-t border-[var(--border-subtle)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Role Editorial Card */}
          <div className="lg:col-span-5">
            <SectionHeader
              number="05"
              eyebrow="Leadership & Community"
              title={leadership.heading}
              className="mb-8"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 sm:p-8 shadow-[var(--shadow-card)]"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-lavender)] px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-violet)]">
                Current Role
              </span>

              <h3 className="mt-4 font-serif text-2xl sm:text-[1.75rem] font-medium text-[var(--text-primary)] leading-snug">
                {leadership.role}
              </h3>

              <div className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[var(--accent-violet)] shrink-0" />
                  <span>{leadership.organization}</span>
                </p>
                <p className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
                  <span>{leadership.period}</span>
                </p>
              </div>

              <p className="mt-5 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed">
                {leadership.description}
              </p>
            </motion.div>
          </div>

          {/* Right Animated Responsibility Timeline */}
          <div className="lg:col-span-7 space-y-4">
            {leadership.responsibilities.map((item, idx) => {
              const Icon = respIcons[idx % respIcons.length];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: idx * 0.06 }}
                  whileHover={{ x: 4 }}
                  className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] backdrop-blur-sm p-5 sm:p-6 flex items-start gap-4 transition-shadow hover:shadow-[var(--shadow-card)]"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[var(--bg-lavender)] text-[var(--accent-violet)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-base sm:text-lg font-medium text-[var(--text-primary)]">
                        {item.title}
                      </h4>
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Optional authentic workshop photos */}
        {photos.length > 0 && (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[var(--border-subtle)]"
              >
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
