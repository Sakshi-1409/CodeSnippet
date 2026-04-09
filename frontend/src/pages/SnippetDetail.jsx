import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Heart, Bookmark, User, Trash2, Copy, Check, ChevronLeft, Github } from 'lucide-react';

const SnippetDetail = () => {
  const { id } = useParams();
  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSnippet = async () => {
      try {
        const { data } = await api.get(`/snippets/${id}`);
        setSnippet(data);
      } catch (error) {
        toast.error('Snippet not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchSnippet();
  }, [id, navigate]);

  const handleLike = async () => {
    if (!user) return toast.info('Please login to like this snippet');
    try {
      const { data } = await api.post(`/snippets/${id}/like`);
      setSnippet({ ...snippet, likes: data.likes });
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const handleSave = async () => {
    if (!user) return toast.info('Please login to save this snippet');
    try {
      const { data } = await api.post(`/snippets/${id}/save`);
      setSnippet({ ...snippet, saves: data.saves });
    } catch (error) {
      toast.error('Action failed');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you certain you want to permanently delete this snippet?')) {
      try {
        await api.delete(`/snippets/${id}`);
        toast.success('Snippet deleted');
        navigate('/dashboard');
      } catch (error) {
        toast.error('Failed to delete snippet');
      }
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippet.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-primary-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!snippet) return null;

  const isLiked = user && snippet.likes.includes(user._id);
  const isSaved = user && snippet.saves.includes(user._id);
  const isOwner = user && snippet.user?._id === user._id;

  return (
    <div className="bg-white dark:bg-[#0d1117] min-h-screen transition-colors pb-20">
      
      {/* GitHub-style Header */}
      <div className="bg-slate-50 dark:bg-[#161b22] border-b border-slate-200 dark:border-slate-800 pt-16 pb-4">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 items-center text-sm font-medium mb-3 text-slate-500 dark:text-slate-400">
            <button onClick={() => navigate(-1)} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-1">
              <ChevronLeft size={16} /> Back
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden shrink-0">
                <User size={16} className="text-slate-500 dark:text-slate-400" />
              </div>
              <div className="flex flex-wrap items-baseline gap-1 text-xl">
                <span className="font-semibold text-primary-600 dark:text-primary-400 hover:underline cursor-pointer">{snippet.user?.name || 'Anonymous'}</span>
                <span className="text-slate-500 dark:text-slate-400 font-light">/</span>
                <span className="font-bold text-slate-900 dark:text-slate-200 hover:underline cursor-pointer">{snippet.title}</span>
                <span className="ml-3 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
                  Public
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex rounded-md shadow-sm">
                <button 
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold border rounded-l-md transition-colors ${
                    isLiked 
                      ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-500/10 dark:border-rose-500/30' 
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-[#21262d] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#30363d]'
                  }`}
                >
                  <Heart size={14} className={isLiked ? "fill-current" : ""} /> Star
                </button>
                <div className="px-3 py-1.5 text-xs font-semibold bg-white border-y border-r border-slate-300 rounded-r-md text-slate-700 dark:bg-[#21262d] dark:border-slate-700 dark:text-slate-300">
                  {snippet.likes.length}
                </div>
              </div>

              <div className="flex rounded-md shadow-sm">
                <button 
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold border rounded-l-md transition-colors ${
                    isSaved 
                      ? 'bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-500/10 dark:border-blue-500/30' 
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 dark:bg-[#21262d] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#30363d]'
                  }`}
                >
                  <Bookmark size={14} className={isSaved ? "fill-current" : ""} /> Fork
                </button>
                <div className="px-3 py-1.5 text-xs font-semibold bg-white border-y border-r border-slate-300 rounded-r-md text-slate-700 dark:bg-[#21262d] dark:border-slate-700 dark:text-slate-300">
                  {snippet.saves.length}
                </div>
              </div>

              {isOwner && (
                <button 
                  onClick={handleDelete}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold border border-red-300 text-red-600 bg-white rounded-md hover:bg-red-50 dark:bg-[#21262d] dark:border-slate-700 dark:text-red-400 dark:hover:border-red-900 transition-colors shadow-sm"
                >
                  <Trash2 size={14} /> 
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 animate-fade-in-up">
        
        {/* About section / Readme equivalent */}
        <div className="mb-6 bg-white dark:bg-[#0d1117] border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
           <div className="px-4 py-3 bg-slate-50 dark:bg-[#161b22] border-b border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
             <Github size={16} /> README.md
           </div>
           <div className="p-8 prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-300">
             <p className="text-[15px] leading-relaxed font-medium">
               {snippet.description}
             </p>
             <div className="mt-6 flex gap-2">
                {snippet.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-200/50 dark:border-primary-500/20 text-xs font-semibold rounded-full hover:bg-primary-100 transition-colors cursor-pointer">
                    {tag}
                  </span>
                ))}
             </div>
           </div>
        </div>

        {/* GitHub Code Viewer Box */}
        <div className="border border-slate-300 dark:border-[#30363d] rounded-lg overflow-hidden bg-white dark:bg-[#0d1117] shadow-sm">
          
          {/* Box Header */}
          <div className="px-4 py-3 bg-slate-50 dark:bg-[#161b22] border-b border-slate-300 dark:border-[#30363d] flex justify-between items-center">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-semibold text-slate-900 dark:text-slate-200">{snippet.user?.name || 'Anonymous'}</span>
              <span className="text-slate-500 dark:text-slate-400">added this {new Date(snippet.createdAt).toLocaleDateString()}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded border border-slate-300 dark:border-slate-600 uppercase tracking-widest">
                {snippet.language}
              </span>
              <button 
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#21262d] text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-50 dark:hover:bg-[#30363d] transition-colors shadow-sm focus:outline-none"
              >
                {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Actual Code */}
          <div className="bg-white dark:bg-[#0d1117] overflow-x-auto text-[13px] leading-5">
             <SyntaxHighlighter
                language={snippet.language === 'react' ? 'jsx' : snippet.language}
                style={vscDarkPlus} 
                customStyle={{ 
                  margin: 0, 
                  padding: '1rem 0', 
                  background: 'transparent',
                  fontFamily: 'ui-monospace,SFMono-Regular,SF Mono,Menlo,Consolas,Liberation Mono,monospace'
                }}
                showLineNumbers
                lineNumberStyle={{ minWidth: '3.5em', paddingRight: '1em', color: '#6e7681', textAlign: 'right', userSelect: 'none' }}
              >
                {snippet.code}
              </SyntaxHighlighter>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SnippetDetail;
