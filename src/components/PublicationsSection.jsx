import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

function renderAuthors(authors) {
  return authors.map((author, index) => {
    const isSelf = author.toLowerCase().includes('jubakti anggoro');
    return (
      <React.Fragment key={`${author}-${index}`}>
        {isSelf ? <span className="author-self">{author}</span> : author}
        {index < authors.length - 1 ? ', ' : ''}
      </React.Fragment>
    );
  });
}

export default function PublicationsSection({ publications, scholarMetrics }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState({});

  const counts = useMemo(() => {
    return {
      all: publications.length,
      journal: publications.filter((p) => p.category === 'journal').length,
      conference: publications.filter((p) => p.category === 'conference').length,
      other: publications.filter((p) => p.category === 'other').length,
    };
  }, [publications]);

  const filteredPublications = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchesCat = activeCategory === 'all' || pub.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.authors.some((a) => a.toLowerCase().includes(q)) ||
        pub.year.toLowerCase().includes(q)
      );
    });
  }, [publications, activeCategory, query]);

  const toggleAbstract = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'journal', label: 'Journals', count: counts.journal },
    { id: 'conference', label: 'Conferences & Preprints', count: counts.conference },
    { id: 'other', label: 'Thesis & Indexed', count: counts.other },
  ];

  return (
    <section id="publications" className="editorial-section editorial-band-slate section-anchor">
      <div className="site-container">
        <div className="editorial-grid">
          <div className="section-rail">
            <div className="section-num">02 / SCHOLARSHIP</div>
            <h2 className="section-heading">Research &amp; Publications</h2>
            <p className="section-note">
              Complete bibliography compiled directly from Google Scholar, covering peer-reviewed
              articles, conference proceedings, working papers, and institutional research.
            </p>

            <div className="scholar-metrics-rail" aria-label="Google Scholar citation metrics">
              <div className="metric-cell">
                <span className="metric-value">{scholarMetrics.indexedWorks}</span>
                <span className="metric-label">Works</span>
              </div>
              <div className="metric-cell">
                <span className="metric-value">{scholarMetrics.citations}</span>
                <span className="metric-label">Citations</span>
              </div>
              <div className="metric-cell">
                <span className="metric-value">{scholarMetrics.hIndex}</span>
                <span className="metric-label">h-index</span>
              </div>
            </div>

            <div className="scholar-rail-link">
              <a
                href={scholarMetrics.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                style={{ fontSize: '0.88rem' }}
              >
                <span>Google Scholar Profile</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <div className="filter-bar">
              <div className="filter-tabs" role="tablist" aria-label="Filter publications by type">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === tab.id}
                    className={`filter-tab ${activeCategory === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(tab.id)}
                  >
                    {tab.label}
                    <span className="filter-count">{tab.count}</span>
                  </button>
                ))}
              </div>

              <div className="pub-search-wrap">
                <input
                  id="publication-search"
                  name="publicationSearch"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by title, venue, author..."
                  aria-label="Filter publications"
                  className="pub-search-input"
                />
              </div>
            </div>

            {filteredPublications.length === 0 ? (
              <p
                style={{
                  padding: '2.5rem 0',
                  color: 'var(--ink-muted)',
                  fontStyle: 'italic',
                }}
              >
                No publications match your current filter.
              </p>
            ) : (
              <ol className="pub-list">
                {filteredPublications.map((pub, idx) => {
                  const isExpanded = Boolean(expandedIds[pub.id]);
                  const primaryLink = pub.publisherUrl || pub.scholarUrl;
                  return (
                    <li key={pub.id} className="pub-row">
                      <div className="pub-year-col">
                        <span className="pub-year">{pub.year}</span>
                        <span className="pub-index">
                          [{String(idx + 1).padStart(2, '0')}]
                        </span>
                      </div>

                      <div>
                        <div className="pub-meta-line">
                          <span className="pub-type">{pub.typeLabel}</span>
                          {pub.citations > 0 && (
                            <span className="pub-cite-pill">
                              · {pub.citations} {pub.citations === 1 ? 'Citation' : 'Citations'}
                            </span>
                          )}
                          {pub.scholarIndexedNote && (
                            <span className="pub-note-tag">· {pub.scholarIndexedNote}</span>
                          )}
                        </div>

                        <h3 className="pub-title">
                          <a href={primaryLink} target="_blank" rel="noopener noreferrer">
                            {pub.title}
                          </a>
                        </h3>

                        <p className="pub-authors">{renderAuthors(pub.authors)}</p>

                        <p className="pub-venue">
                          <em>{pub.venue}</em>
                          {pub.venueDetails ? `, ${pub.venueDetails}` : ''}
                        </p>

                        <div className="pub-actions">
                          {pub.summary && (
                            <button
                              type="button"
                              className="pub-action-btn"
                              aria-expanded={isExpanded}
                              onClick={() => toggleAbstract(pub.id)}
                            >
                              <span>{isExpanded ? 'Hide Summary' : 'Summary'}</span>
                              {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>
                          )}

                          {pub.publisherUrl && (
                            <a
                              href={pub.publisherUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pub-action-btn"
                            >
                              <span>Publisher / Full Text</span>
                              <ArrowUpRight size={13} />
                            </a>
                          )}

                          <a
                            href={pub.scholarUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pub-action-btn"
                          >
                            <span>Google Scholar</span>
                            <ArrowUpRight size={13} />
                          </a>
                        </div>

                        {isExpanded && pub.summary && (
                          <div className="pub-abstract-panel">
                            <p>{pub.summary}</p>
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
