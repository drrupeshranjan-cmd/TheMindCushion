import React, { useState } from 'react';
import { BLOG_POSTS } from '../data';
import { Calendar, User, Clock, ChevronRight, BookOpen, Tag } from 'lucide-react';
import { BlogPost } from '../types';

export const BlogsView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const categories = ['All', 'Mental Health', 'Anxiety', 'Depression', 'OCD', 'Child Psychology', 'Neuropsychology', 'Stress', 'Relationships', 'Research Updates'];

  const filteredPosts = selectedCategory === 'All' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(p => p.category === selectedCategory);

  return (
    <div className="py-16 px-6 md:px-12 lg:px-24 bg-brand-cream/30 max-w-7xl mx-auto font-sans">
      
      {readingPost ? (
        // Active Blog Reader view
        <div className="bg-white border border-brand-sage/20 rounded-3xl p-8 lg:p-12 shadow-sm space-y-8 animate-in fade-in duration-300 max-w-4xl mx-auto">
          <button
            onClick={() => setReadingPost(null)}
            className="text-brand-teal hover:text-brand-gold text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
          >
            ← Return to Blog Library
          </button>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 text-[10px] font-bold text-brand-gold uppercase tracking-widest">
              <span className="bg-brand-gold/10 border border-brand-gold/20 px-2 py-0.5 rounded">
                {readingPost.category}
              </span>
            </div>
            <h1 className="font-serif-title text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-teal leading-tight">
              {readingPost.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1"><User className="w-4 h-4 text-brand-teal" /> By {readingPost.author}</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-brand-teal" /> {readingPost.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-brand-teal" /> {readingPost.readTime} Read</span>
            </div>
          </div>

          <div className="h-96 rounded-2xl overflow-hidden border border-brand-sage/20 shadow bg-slate-100">
            <img 
              src={readingPost.image} 
              alt={readingPost.title} 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Render article contents with simple markdown style spacing */}
          <div className="text-slate-600 text-sm leading-relaxed space-y-6 max-w-3xl border-t border-brand-sage/10 pt-6">
            {readingPost.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="font-serif-title text-2xl font-bold text-brand-teal pt-4">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                return (
                  <ul key={index} className="list-disc pl-6 space-y-2 text-xs sm:text-sm">
                    {paragraph.split('\n').map((li, liIdx) => (
                      <li key={liIdx}>{li.replace(/^[1\-\d\.\s]+/, '')}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="text-xs sm:text-sm">
                  {paragraph.replace(/\*\*/g, '')}
                </p>
              );
            })}
          </div>

          <div className="border-t border-brand-sage/20 pt-6 flex justify-between items-center text-xs">
            <div className="flex gap-2">
              {readingPost.tags.map((tag, idx) => (
                <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-500 px-2.5 py-1 rounded-full flex items-center gap-1 text-[10px]">
                  <Tag className="w-3 h-3 text-brand-teal" /> {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => setReadingPost(null)}
              className="bg-brand-teal text-white py-1.5 px-4 rounded-lg font-bold hover:bg-brand-teal/95 cursor-pointer"
            >
              Back
            </button>
          </div>
        </div>
      ) : (
        // Grid library list
        <div className="space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">SEO-Optimized Library</span>
            <h1 className="font-serif-title text-4xl sm:text-5xl font-bold text-brand-charcoal">
              Mental Health Research & Insights
            </h1>
            <p className="text-slate-600 text-sm">
              Standard clinical guides, evidence-based coping manuals, and neuropsychological literature updates authored by our licensed experts.
            </p>
            <div className="h-[2px] w-20 bg-brand-gold mx-auto mt-4"></div>
          </div>

          {/* Horizontal category selector */}
          <div className="flex gap-2 overflow-x-auto py-2 custom-scrollbar border-b border-brand-sage/20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-1.5 px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  selectedCategory === cat 
                    ? 'bg-brand-teal border-brand-teal text-white shadow-sm font-bold' 
                    : 'bg-white border-brand-sage/30 text-brand-charcoal hover:border-brand-teal hover:bg-brand-teal/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Post Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div 
                key={post.id}
                className="bg-white border border-brand-sage/20 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-brand-teal/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="h-44 relative bg-slate-100 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-brand-teal text-white text-[9px] font-bold px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-4 text-[10px] text-slate-400 font-semibold font-mono">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-brand-gold" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-brand-gold" /> {post.readTime} Read</span>
                    </div>

                    <h3 className="font-serif-title text-xl font-bold text-brand-teal line-clamp-2 leading-tight">
                      {post.title}
                    </h3>

                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-medium">By {post.author}</span>
                  <button
                    onClick={() => setReadingPost(post)}
                    className="text-brand-teal hover:text-brand-gold text-xs font-bold flex items-center gap-1 group/btn cursor-pointer"
                  >
                    Read Article <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};
