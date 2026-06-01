import { motion } from 'framer-motion';
import { categories } from '../data/apps';

export function CategoryTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="mb-8 flex items-center justify-center gap-2 px-4">
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            active === cat.id ? 'text-text' : 'text-text-dim hover:text-text'
          }`}
        >
          {active === cat.id && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 rounded-lg bg-surface border border-border"
              transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
            />
          )}
          <span className="relative z-10">{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
