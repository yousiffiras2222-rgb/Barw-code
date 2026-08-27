import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter, { SubmitBand } from './components/SiteFooter.jsx';
import Home from './pages/Home.jsx';
import Browse from './pages/Browse.jsx';
import Article from './pages/Article.jsx';
import { Archive, CurrentIssue, EarlyView, Issue } from './pages/Issues.jsx';
import DocPage, { PoliciesIndex } from './pages/DocPage.jsx';
import EditorialTeam from './pages/EditorialTeam.jsx';
import NotFound from './pages/NotFound.jsx';
import { docPages } from './data/pages.js';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [progress, setProgress] = useState(null);
  const { pathname } = useLocation();
  const isArticle = pathname.startsWith('/articles/');

  useEffect(() => {
    if (!isArticle) setProgress(null);
  }, [isArticle]);

  return (
    <>
      <SiteHeader progress={isArticle ? progress : null} />
      <ScrollToTop />

      <main id="main" className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/current" element={<CurrentIssue />} />
          <Route path="/early-view" element={<EarlyView />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/issues/:id" element={<Issue />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/articles/:slug" element={<Article onProgress={setProgress} />} />
          <Route path="/about/editorial-team" element={<EditorialTeam />} />
          <Route path="/policies" element={<PoliciesIndex />} />

          {/* Every prose page is driven by src/data/pages.js */}
          {Object.values(docPages).map((page) => (
            <Route key={page.slug} path={`/${page.slug}`} element={<DocPage />} />
          ))}

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isArticle && <SubmitBand />}
      <SiteFooter />
    </>
  );
}
