import { useParams, Link } from 'react-router-dom';
import { apps } from '../data/apps';
import { useFavorites, useRecent } from '../hooks/useStorage';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Play } from 'lucide-react';
import { useEffect } from 'react';

export function AppDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const app = apps.find(a => a.slug === slug);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addRecent } = useRecent();

  useEffect(() => {
    if (app) addRecent(app.id);
    window.scrollTo(0, 0);
  }, [app?.id]);

  if (!app) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 text-5xl">🤷</div>
          <p className="text-text-dim">应用不存在</p>
          <Link to="/" className="mt-4 inline-block text-sm text-accent">返回首页</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* Back */}
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-text-dim no-underline transition-colors hover:text-text">
        <ArrowLeft className="h-4 w-4" /> 返回首页
      </Link>

      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className={`rounded-2xl border border-border bg-gradient-to-br ${app.gradient} p-8 md:p-12`}>
          <div className="flex flex-col md:flex-row md:items-start md:gap-8">
            <div className="mb-6 text-6xl md:mb-0">{app.icon}</div>
            <div className="flex-1">
              <h1 className="mb-2 text-3xl font-bold text-text">{app.nameCn}</h1>
              <p className="mb-1 text-sm text-text-dim">{app.name}</p>
              <p className="mb-6 text-base text-text-dim">{app.descriptionCn}</p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/apps/${app.slug}/play`}
                  className="flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white no-underline transition-all hover:shadow-[0_0_20px_rgba(167,139,250,0.3)]"
                >
                  <Play className="h-4 w-4" /> 开始体验
                </Link>
                <button
                  onClick={() => toggleFavorite(app.id)}
                  className={`flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-medium transition-all ${
                    isFavorite(app.id)
                      ? 'border-red-400/40 bg-red-400/10 text-red-400'
                      : 'border-border bg-surface text-text-dim hover:text-text'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isFavorite(app.id) ? 'fill-red-400' : ''}`} />
                  {isFavorite(app.id) ? '已收藏' : '收藏'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Details Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <h3 className="mb-4 text-sm font-bold text-text">✨ 功能特点</h3>
          <ul className="space-y-2">
            {app.features.map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-text-dim">
                <span className="h-1 w-1 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <h3 className="mb-4 text-sm font-bold text-text">🛠️ 技术栈</h3>
          <div className="mb-6 flex flex-wrap gap-2">
            {app.techStack.map(t => (
              <span key={t} className="rounded-lg bg-accent/10 px-3 py-1 text-sm text-accent">{t}</span>
            ))}
          </div>
          <h3 className="mb-4 text-sm font-bold text-text">🏷️ 标签</h3>
          <div className="flex flex-wrap gap-2">
            {app.tags.map(t => (
              <span key={t} className="rounded-lg bg-white/5 px-3 py-1 text-sm text-text-dim">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
