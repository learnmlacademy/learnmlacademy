import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { BLOG_MODIFICATION_DATES } from '../utils/revisionDates';
import { blogPosts } from '../data/blog';
import { Calendar, Clock, Tag, ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { NewsletterSignup } from '../components/NewsletterSignup';
import { CorePrerequisitesCard } from '../components/navigation/CorePrerequisitesCard';
import { getInterviewHandbookForBlog } from '../data/interviewHandbooks';
import { contentMap } from '../content/blog/registry';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  useEffect(() => { window.scrollTo(0, 0); }, [post]);

  if (!post || !slug) return <Navigate to="/blog" />;

  const revised = BLOG_MODIFICATION_DATES[slug];
  const currentIdx = blogPosts.findIndex(p => p.slug === slug);
  const prevPost = currentIdx > 0 ? blogPosts[currentIdx - 1] : null;
  const nextPost = currentIdx < blogPosts.length - 1 ? blogPosts[currentIdx + 1] : null;
  const content = contentMap[slug];
  const categoryColors: Record<string, string> = {
    Algorithms: 'bg-indigo-100 text-indigo-700',
    Career: 'bg-emerald-100 text-emerald-700',
    Fundamentals: 'bg-amber-100 text-amber-700',
    'Data Science': 'bg-violet-100 text-violet-700',
  };
  const catColor = categoryColors[post.category] || 'bg-slate-100 text-slate-700';
  const handbook = getInterviewHandbookForBlog(slug);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-400 mb-8">
        <Link to="/" className="text-slate-600 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-xs transition-colors">Home</Link>
        <span aria-hidden="true">›</span>
        <Link to="/blog" className="text-slate-600 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-xs transition-colors">Blog</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page" className="min-w-0 text-slate-600">{post.title}</span>
      </nav>

      {/* Post header */}
      <header className="mb-10">
        <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 ${catColor}`}>{post.category}</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-4">{post.title}</h1>
        <p className="text-lg text-slate-500 leading-relaxed mb-6">{post.excerpt}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 pb-6 border-b border-slate-100">
          <Link to="/about" className="font-semibold text-indigo-700 underline">Published by LearnMLAcademy</Link>
          <Link to="/about" rel="author" className="underline underline-offset-2">Written by Prateek Sharan</Link>
          <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4"/><time dateTime={post.date}>Published {new Date(post.date).toLocaleDateString('en-US',{timeZone:'UTC',year:'numeric',month:'long',day:'numeric'})}</time></span>
          {revised && <time dateTime={revised}>Updated {revised}</time>}
          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4"/>{post.readTime} min read</span>
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 bg-slate-50 border border-slate-100 text-slate-500 px-2 py-0.5 rounded-full text-xs">
                <Tag className="w-2.5 h-2.5"/>{tag}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-3 text-sm text-slate-600">Reading time includes code at 200 words per minute. Allow extra time for practice.</p>
      </header>

      {/* PDF download banner for interview preparation posts */}
      {slug.includes('interview-prep-guide') && (
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 mb-8 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-white font-bold text-lg">Free: {handbook.shortTitle} PDF</p>
            <p className="text-indigo-200 text-sm">Detailed explanations, examples, diagrams and interview-ready answers</p>
          </div>
          <a href="#get-pdf"
            className="flex items-center gap-2 bg-white text-indigo-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-50 transition-colors flex-shrink-0">
            <Download className="w-4 h-4"/> Get Free PDF
          </a>
        </div>
      )}

      {/* Core Prerequisite Concepts Card */}
      <CorePrerequisitesCard slug={slug} />

      {/* Content or coming soon */}
      <article className="prose prose-slate prose-lg max-w-none">
        {content || (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-12 text-center">
            <div className="text-5xl mb-4">✍️</div>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">Article Coming Soon</h2>
            <p className="text-slate-500 mb-6">This article is being written. Subscribe to get notified when it goes live.</p>
          </div>
        )}
      </article>

      {/* Newsletter / matching interview handbook */}
      <div id="get-pdf" className="mt-12 scroll-mt-24">
        <NewsletterSignup {...handbook} />
      </div>

      {/* Post navigation */}
      <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-8 gap-4">
        {prevPost ? (
          <Link to={`/blog/${prevPost.slug}`} className="group flex items-center gap-3 text-left max-w-xs">
            <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 flex-shrink-0 transition-colors"/>
            <div>
              <p className="text-xs text-slate-400 mb-1">Previous article</p>
              <p className="text-sm font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors line-clamp-2">{prevPost.title}</p>
            </div>
          </Link>
        ) : <div/>}
        {nextPost && (
          <Link to={`/blog/${nextPost.slug}`} className="group flex items-center gap-3 text-right max-w-xs ml-auto">
            <div>
              <p className="text-xs text-slate-400 mb-1">Next article</p>
              <p className="text-sm font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors line-clamp-2">{nextPost.title}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 flex-shrink-0 transition-colors"/>
          </Link>
        )}
      </div>
    </div>
  );
}
