import { motion } from 'framer-motion';
import { ArrowDown, Shuffle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apps } from '../data/apps';

export function Hero() {
  const navigate = useNavigate();

  const randomApp = () => {
    const app = apps[Math.floor(Math.random() * apps.length)];
    navigate(`/apps/${app.slug}`);
  };

  return (
    <section className="relative overflow-hidden px-4 pt-20 pb-16 md:pt-32 md:pb-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/5 blur-[120px]" />
        <div className="grid-pattern absolute inset-0 opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            AI × Human Creative Playground
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-4 text-4xl font-bold tracking-tight md:text-6xl"
        >
          <span className="gradient-text">Vibecoding Lab</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 text-lg text-text-dim md:text-xl"
        >
          10+ AI 生成应用与创意实验
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-10 text-sm text-text-dim/70"
        >
          探索由 AI 与人类共同创造的工具、游戏与创意项目
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-4"
        >
          <button
            onClick={() => document.getElementById('apps')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-white transition-all hover:shadow-[0_0_20px_rgba(167,139,250,0.3)] hover:brightness-110"
          >
            开始探索
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            onClick={randomApp}
            className="flex items-center gap-2 rounded-xl border border-border bg-surface px-6 py-3 text-sm font-medium text-text-dim transition-all hover:border-accent/40 hover:text-text"
          >
            <Shuffle className="h-4 w-4" />
            随机体验
          </button>
        </motion.div>
      </div>
    </section>
  );
}
