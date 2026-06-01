import { useParams, Link } from 'react-router-dom';
import { apps } from '../data/apps';
import { ArrowLeft, Maximize2, Minimize2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export function AppPlayPage() {
  const { slug } = useParams<{ slug: string }>();
  const app = apps.find(a => a.slug === slug);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (app) document.title = `${app.nameCn} — Vibecoding Lab`;
    return () => { document.title = 'Vibecoding Lab — AI × Human Creative Playground'; };
  }, [app]);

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
    <div className={`flex flex-col ${fullscreen ? 'fixed inset-0 z-50 bg-bg' : 'h-[calc(100vh-64px)]'}`}>
      {/* Toolbar */}
      <div className="flex h-12 items-center justify-between border-b border-border bg-surface/80 px-4 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <Link to={`/apps/${app.slug}`} className="flex items-center gap-1.5 text-sm text-text-dim no-underline transition-colors hover:text-text">
            <ArrowLeft className="h-3.5 w-3.5" /> 返回详情
          </Link>
          <span className="text-border">|</span>
          <span className="text-sm text-text">{app.icon} {app.nameCn}</span>
        </div>
        <button
          onClick={() => setFullscreen(!fullscreen)}
          className="flex h-8 items-center gap-1.5 rounded-lg bg-white/5 px-3 text-xs text-text-dim transition-colors hover:bg-white/10 hover:text-text"
        >
          {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          {fullscreen ? '退出全屏' : '全屏'}
        </button>
      </div>

      {/* App iframe */}
      <iframe
        src={`/apps/${app.folder}/index.html`}
        className="app-frame flex-1"
        title={app.name}
        sandbox="allow-scripts allow-same-origin allow-popups"
      />
    </div>
  );
}
