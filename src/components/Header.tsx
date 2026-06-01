import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Sparkles, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export function Header({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (v: string) => {
    setQuery(v);
    onSearch(v);
    if (v && window.location.pathname !== '/') navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-base font-bold text-text">Vibecoding Lab</span>
        </Link>

        <div className="flex items-center gap-3">
          <motion.div
            className={`relative hidden items-center rounded-xl border bg-surface md:flex ${
              focused ? 'border-accent w-72' : 'border-border w-56'
            }`}
            animate={{ width: focused ? 288 : 224 }}
            transition={{ duration: 0.2 }}
          >
            <Search className="ml-3 h-4 w-4 text-text-dim" />
            <input
              className="w-full bg-transparent px-3 py-2 text-sm text-text outline-none placeholder:text-text-dim"
              placeholder="搜索应用..."
              value={query}
              onChange={e => handleSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
          </motion.div>

          <a
            href="https://github.com/C1801SYQ/vibecoding"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-text-dim no-underline transition-colors hover:border-accent hover:text-text"
          >
            <ExternalLink className="h-4 w-4" />
            <span className="hidden md:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
