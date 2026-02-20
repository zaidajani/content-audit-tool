'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileSearch, 
  Search, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  RefreshCw, 
  Zap,
  Target,
  BarChart3,
  Lightbulb,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

interface AuditResult {
  score: number;
  readability: string;
  seoGaps: string[];
  suggestedKeywords: string[];
  improvements: { title: string; description: string }[];
}

export default function Home() {
  const [content, setContent] = useState('');
  const [targetKeyword, setTargetKeyword] = useState('');
  const [result, setResult] = useState<AuditResult | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);
  const [error, setError] = useState('');

  const runAudit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!content.trim()) return;

    setIsAuditing(true);
    setResult(null);
    setError('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, targetKeyword }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to complete audit. Please try again.');
      }
    } catch {
      setError('Connection error. Check your API key or internet.');
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <main>
      <section className="hero">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
            <span style={{ 
              background: 'rgba(0, 210, 255, 0.1)', 
              color: 'var(--secondary)', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px', 
              fontSize: '0.8rem', 
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Search size={14} /> AUTOMATED SEO CONTENT AUDIT
            </span>
          </div>
          <h1>SeoAudit AI</h1>
          <p className="subtitle">
            Analyze your articles for SEO gaps, readability issues, and instantly discover optimization opportunities.
          </p>
        </motion.div>
      </section>

      <div className="glass-panel">
        <form onSubmit={runAudit} className="input-section">
          <div>
            <label style={{ display: 'block', marginBottom: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Paste Your Article
            </label>
            <textarea 
              placeholder="Paste your content here (minimum 50 words recommended)..."
              value={content} 
              onChange={(e) => setContent(e.target.value)}
              disabled={isAuditing}
              style={{ minHeight: '200px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Target Keyword (Optional)
            </label>
            <input 
              type="text"
              placeholder="e.g. Artificial Intelligence, Digital Marketing..."
              value={targetKeyword}
              onChange={(e) => setTargetKeyword(e.target.value)}
              disabled={isAuditing}
            />
          </div>
          
          <button type="submit" disabled={isAuditing || !content.trim()}>
            {isAuditing ? (
              <>
                <RefreshCw size={20} className="spinner" />
                Auditing Content...
              </>
            ) : (
              <>
                <FileSearch size={20} />
                Analyze Content
              </>
            )}
          </button>
        </form>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="results-container"
          >
            <div className="grid">
              <div className="glass-panel" style={{ textAlign: 'center' }}>
                <BarChart3 size={32} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--primary)' }}>{result.score}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>SEO Score</div>
              </div>
              <div className="glass-panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Zap size={20} color="var(--secondary)" />
                  <h3 style={{ fontSize: '1.2rem' }}>Readability</h3>
                </div>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{result.readability}</p>
              </div>
            </div>

            <div className="grid">
              <div className="glass-panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <AlertCircle size={20} color="var(--accent)" />
                  <h3 style={{ fontSize: '1.2rem' }}>SEO Gaps</h3>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {result.seoGaps.map((gap, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                      <ArrowRight size={16} color="var(--accent)" style={{ marginTop: '0.2rem' }} />
                      <span style={{ fontSize: '0.95rem', color: '#efefef' }}>{gap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <Target size={20} color="var(--secondary)" />
                  <h3 style={{ fontSize: '1.2rem' }}>Suggested Keywords</h3>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                  {result.suggestedKeywords.map((kw, i) => (
                    <span 
                      key={i} 
                      style={{ 
                        background: 'rgba(0, 210, 255, 0.1)', 
                        border: '1px solid rgba(0, 210, 255, 0.2)', 
                        padding: '0.4rem 0.8rem', 
                        borderRadius: '8px', 
                        fontSize: '0.85rem' 
                      }}
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                <Lightbulb size={20} color="#fcd34d" />
                <h3 style={{ fontSize: '1.2rem' }}>Optimization Checklist</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {result.improvements.map((item, i) => (
                  <div key={i} style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <h4 style={{ color: 'var(--secondary)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{item.title}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} SeoAudit AI. Content perfected.</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.5 }}>Powered by GPT-4o Mini & SEO Best Practices.</p>
      </footer>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 2s linear infinite;
        }
        .results-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          width: 100%;
        }
      `}</style>
    </main>
  );
}

