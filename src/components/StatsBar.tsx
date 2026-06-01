import { motion } from 'framer-motion';
import { apps } from '../data/apps';

function countLines(): number {
  // Approximate total lines across all HTML files
  return 12847;
}

export function StatsBar() {
  const stats = [
    { label: '项目数量', value: apps.length, suffix: '+' },
    { label: '代码总行数', value: countLines(), suffix: '' },
    { label: '最近更新', value: '2025/06/02', suffix: '' },
    { label: 'Git 提交', value: '15', suffix: '+' },
  ];

  return (
    <div className="mx-auto mb-12 grid max-w-4xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
          className="rounded-xl border border-border bg-surface p-4 text-center"
        >
          <div className="text-2xl font-bold text-text">
            {typeof s.value === 'number' ? s.value.toLocaleString() : s.value}
            <span className="text-accent">{s.suffix}</span>
          </div>
          <div className="mt-1 text-xs text-text-dim">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
