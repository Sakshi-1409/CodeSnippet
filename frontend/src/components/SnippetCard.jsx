import { Link } from 'react-router-dom';
import { Heart, Bookmark } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

const languageColors = {
  javascript: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/30',
  python: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30',
  java: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-500/20 dark:text-red-300 dark:border-red-500/30',
  cpp: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/30',
  react: 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/30',
  html: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/30',
  bash: 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-600',
  sql: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30',
  other: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700',
};

const SnippetCard = ({ snippet }) => {
  const badgeClass = languageColors[snippet.language?.toLowerCase()] || languageColors.other;

  // Extract exactly 3 lines of code for preview
  const codePreview = snippet.code.split('\n').slice(0, 4).join('\n') + (snippet.code.split('\n').length > 4 ? '\n...' : '');

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-primary-500/10 border border-slate-100 dark:border-slate-800 transition-all duration-300 overflow-hidden flex flex-col h-full transform hover:-translate-y-1">
      
      {/* Code Preview Section (Top) */}
      <div className="bg-slate-900 dark:bg-[#1a1b23] relative h-32 overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div className="absolute top-3 left-4 flex gap-1.5 z-10">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 border border-red-600"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-yellow-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 border border-green-600"></div>
        </div>
        <div className="absolute top-0 right-0 p-3 z-10">
          <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md border uppercase tracking-wider ${badgeClass} inline-block opacity-90`}>
            {snippet.language}
          </span>
        </div>
        <div className="absolute inset-0 pt-8 pointer-events-none opacity-80 mix-blend-screen scale-105">
           <SyntaxHighlighter
              language={snippet.language === 'react' ? 'jsx' : snippet.language}
              style={tomorrow}
              customStyle={{ background: 'transparent', padding: '0 1rem', fontSize: '11px', margin: 0, overflow: 'hidden' }}
              wrapLines={false}
            >
              {codePreview}
            </SyntaxHighlighter>
        </div>
        {/* Gradient overlay to fade code out at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-900 dark:from-[#1a1b23] to-transparent z-10"></div>
      </div>

      <div className="p-6 flex-grow flex flex-col pt-5">
        <Link to={`/snippet/${snippet._id}`} className="block block-grow mb-2">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-1 leading-tight">
            {snippet.title}
          </h3>
        </Link>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-5 line-clamp-2 leading-relaxed flex-grow font-medium">
          {snippet.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {snippet.tags?.slice(0, 3).map(tag => (
            <span key={tag} className="px-2.5 py-1 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 text-xs font-semibold rounded-lg">
              #{tag}
            </span>
          ))}
          {snippet.tags?.length > 3 && (
            <span className="px-2.5 py-1 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-semibold rounded-lg">
              +{snippet.tags.length - 3}
            </span>
          )}
        </div>
      </div>
      
      <div className="bg-slate-50/80 dark:bg-slate-800/50 backdrop-blur-sm px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xs uppercase shadow-sm">
            {snippet.user?.name?.charAt(0) || '?'}
          </div>
          <span className="font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[100px] text-xs tracking-wide">
            {snippet.user?.name || 'Anonymous'}
          </span>
        </div>
        <div className="flex items-center gap-4 font-bold text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 group/icon">
            <Heart size={16} className="group-hover/icon:text-rose-500 dark:group-hover/icon:text-rose-400 transition-colors" />
            <span className="group-hover/icon:text-rose-600 dark:group-hover/icon:text-rose-300 transition-colors">{snippet.likes?.length || 0}</span>
          </div>
          <div className="flex items-center gap-1.5 group/icon mt-0.5">
            <Bookmark size={15} className="group-hover/icon:text-primary-500 dark:group-hover/icon:text-primary-400 transition-colors" />
            <span className="group-hover/icon:text-primary-600 dark:group-hover/icon:text-primary-300 transition-colors">{snippet.saves?.length || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnippetCard;
