import { useState, useMemo } from 'react';
import { apps } from '../data/apps';
import { Hero } from '../components/Hero';
import { StatsBar } from '../components/StatsBar';
import { CategoryTabs } from '../components/CategoryTabs';
import { AppCard } from '../components/AppCard';
import { useFavorites, useRecent } from '../hooks/useStorage';
import { motion } from 'framer-motion';
import { Clock, Heart } from 'lucide-react';

export function HomePage({ search }: { search: string }) {
  const [category, setCategory] = useState('all');
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { recent } = useRecent();

  const filtered = useMemo(() => {
    let list = apps;
    if (category !== 'all') list = list.filter(a => a.category === category);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        a =>
          a.name.toLowerCase().includes(q) ||
          a.nameCn.includes(q) ||
          a.descriptionCn.includes(q) ||
          a.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [category, search]);

  const recentApps = recent.map(id => apps.find(a => a.id === id)).filter(Boolean).slice(0, 4);
  const favApps = favorites.map(id => apps.find(a => a.id === id)).filter(Boolean);

  return (
    <div>
      <Hero />
      <StatsBar />

      {/* Recent & Favorites */}
      {!search && category === 'all' && (
        <div className="mx-auto mb-12 max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2">
            {recentApps.length > 0 && (
              <div>
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-text-dim">
                  <Clock className="h-4 w-4" /> 最近体验
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentApps.map(app => app && (
                    <a
                      key={app.id}
                      href={`/apps/${app.slug}`}
                      className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text no-underline transition-colors hover:border-accent/40"
                    >
                      <span>{app.icon}</span>
                      <span>{app.nameCn}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
            {favApps.length > 0 && (
              <div>
                <div className="mb-4 flex items-center gap-2 text-sm font-bold text-text-dim">
                  <Heart className="h-4 w-4" /> 我的收藏
                </div>
                <div className="flex flex-wrap gap-2">
                  {favApps.map(app => app && (
                    <a
                      key={app.id}
                      href={`/apps/${app.slug}`}
                      className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text no-underline transition-colors hover:border-accent/40"
                    >
                      <span>{app.icon}</span>
                      <span>{app.nameCn}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Apps Grid */}
      <div id="apps" className="mx-auto max-w-6xl px-4 pb-20">
        <CategoryTabs active={category} onChange={setCategory} />

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center text-text-dim"
          >
            <div className="mb-4 text-4xl">🔍</div>
            <p>没有找到匹配的应用</p>
          </motion.div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((app, i) => (
              <AppCard
                key={app.id}
                app={app}
                isFavorite={isFavorite(app.id)}
                onToggleFavorite={toggleFavorite}
                index={i}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center">
        <p className="text-sm text-text-dim">
          Vibecoding Lab — AI × Human Creative Playground
        </p>
        <p className="mt-1 text-xs text-text-dim/50">
          Built with React, TypeScript, Vite & TailwindCSS
        </p>
      </footer>
    </div>
  );
}
