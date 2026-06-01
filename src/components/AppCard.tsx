import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import type { App } from '../data/apps';

export function AppCard({
  app,
  isFavorite,
  onToggleFavorite,
  index,
}: {
  app: App;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_30px_rgba(167,139,250,0.1)]">
        {/* Gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

        <div className="relative z-10">
          {/* Top row */}
          <div className="mb-4 flex items-start justify-between">
            <div className="text-4xl">{app.icon}</div>
            <button
              onClick={e => { e.preventDefault(); onToggleFavorite(app.id); }}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 transition-colors hover:bg-white/10"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isFavorite ? 'fill-red-400 text-red-400' : 'text-text-dim'
                }`}
              />
            </button>
          </div>

          {/* Name */}
          <h3 className="mb-1 text-lg font-bold text-text">{app.nameCn}</h3>
          <p className="mb-1 text-xs text-text-dim">{app.name}</p>
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-text-dim">
            {app.descriptionCn}
          </p>

          {/* Tags */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            {app.tags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-text-dim"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <Link
            to={`/apps/${app.slug}`}
            className="flex items-center gap-2 text-sm font-medium text-accent no-underline transition-colors group-hover:text-accent2"
          >
            立即体验
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
