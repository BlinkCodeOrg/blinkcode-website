import { ArrowUp, ChevronLeft, ChevronRight, Github, Menu, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import type { DocsEntry } from '../../docs/docsNavigation';
import { docsNavigation } from '../../docs/docsNavigation';
import { siteConfig } from '../../siteConfig';

interface DocsLayoutProps {
  children: React.ReactNode;
  current: DocsEntry;
}

interface DocsTableOfContentsItem {
  id: string;
  title: string;
}

export default function DocsLayout({ children, current }: DocsLayoutProps) {
  const location = useLocation();
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [tableOfContents, setTableOfContents] = useState<DocsTableOfContentsItem[]>([]);
  const [activeSection, setActiveSection] = useState('');
  const currentIndex = docsNavigation.findIndex(entry => entry.slug === current.slug);
  const previous = docsNavigation[currentIndex - 1];
  const next = docsNavigation[currentIndex + 1];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return normalized
      ? docsNavigation.filter(entry => `${entry.title} ${entry.description}`.toLocaleLowerCase().includes(normalized))
      : docsNavigation;
  }, [query]);
  const groups = ['Начало', 'Справочник', 'Выпуск'] as const;

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0 });
      return;
    }

    const timeout = window.setTimeout(() => {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [current.slug, location.hash]);

  useEffect(() => {
    const sectionElements = Array.from(document.querySelectorAll<HTMLElement>('.docs-content .docs-section[id]'));
    const items = sectionElements.map(section => ({
      id: section.id,
      title: section.querySelector('h2')?.textContent?.trim() || section.id,
    }));

    setTableOfContents(items);
    setActiveSection(items[0]?.id || '');

    const observer = new IntersectionObserver(entries => {
      const visibleEntry = entries
        .filter(entry => entry.isIntersecting)
        .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];

      if (visibleEntry?.target.id) {
        setActiveSection(visibleEntry.target.id);
      }
    }, { rootMargin: '-112px 0px -68% 0px' });

    sectionElements.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [children, current.slug]);

  return (
    <div className="docs-portal">
      <header className="docs-header">
        <div className="docs-header-inner">
          <Link to="/" className="docs-brand">
            <img src="/icon-192.png" alt="" />
            <strong>BlinkCode</strong>
            <span>Developer Docs</span>
          </Link>
          <nav>
            <Link to="/product">Продукт</Link>
            <Link to="/docs/extensions/overview" className="active">Документация</Link>
            <Link to="/download">Скачать</Link>
          </nav>
          <div className="docs-header-actions">
            <a href={siteConfig.repositoryUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <button type="button" onClick={() => setNavigationOpen(true)}><Menu size={18} /></button>
          </div>
        </div>
      </header>

      <div className="docs-layout">
        <aside className={`docs-navigation ${navigationOpen ? 'is-open' : ''}`}>
          <div className="docs-navigation-mobile-head">
            <strong>Документация</strong>
            <button type="button" onClick={() => setNavigationOpen(false)}><X size={17} /></button>
          </div>
          <label className="docs-navigation-search">
            <Search size={14} />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Поиск по разделам" />
          </label>
          <nav>
            {groups.map(group => {
              const entries = filtered.filter(entry => entry.group === group);
              if (!entries.length) return null;
              return (
                <section key={group}>
                  <h2>{group}</h2>
                  {entries.map(entry => (
                    <NavLink key={entry.slug} to={`/docs/extensions/${entry.slug}`} onClick={() => setNavigationOpen(false)}>
                      <strong>{entry.title}</strong>
                      <small>{entry.description}</small>
                    </NavLink>
                  ))}
                </section>
              );
            })}
          </nav>
          <div className="docs-navigation-version">
            <span>Extension API</span>
            <strong>Schema v1</strong>
          </div>
        </aside>
        {navigationOpen && <button type="button" className="docs-navigation-backdrop" aria-label="Закрыть навигацию" onClick={() => setNavigationOpen(false)} />}

        <main className="docs-article">
          <header className="docs-article-hero">
            <div className="docs-article-kicker">EXTENSION DEVELOPMENT · SCHEMA V1</div>
            <h1>{current.title}</h1>
            <p>{current.description}</p>
            <div className="docs-article-meta">
              <span>BlinkCode 0.4.x</span>
              <span>Node.js 20+</span>
              <span>Обновлено 14 июня 2026</span>
            </div>
          </header>
          <article className="docs-content">{children}</article>
          <nav className="docs-pagination">
            {previous ? <Link to={`/docs/extensions/${previous.slug}`}><ChevronLeft size={17} /><span><small>Предыдущая глава</small>{previous.title}</span></Link> : <span />}
            {next && <Link to={`/docs/extensions/${next.slug}`} className="next"><span><small>Следующая глава</small>{next.title}</span><ChevronRight size={17} /></Link>}
          </nav>
        </main>

        <aside className="docs-aside">
          <nav className="docs-toc" aria-label="Оглавление главы">
            <span>В этой главе</span>
            {tableOfContents.map(item => (
              <a
                className={activeSection === item.id ? 'active' : ''}
                href={`#${item.id}`}
                key={item.id}
              >
                {item.title}
              </a>
            ))}
            <a
              className="docs-back-to-top"
              href="#top"
              onClick={event => {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <ArrowUp size={13} />
              Наверх
            </a>
          </nav>
          <div className="docs-help-card">
            <strong>Нашли ошибку?</strong>
            <p>Документация сверена с текущим исходным кодом BlinkCode.</p>
            <a href={siteConfig.issuesUrl} target="_blank" rel="noreferrer">Создать issue</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
