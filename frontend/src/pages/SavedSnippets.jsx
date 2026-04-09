import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import SnippetCard from '../components/SnippetCard';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Bookmark, Search, Compass } from 'lucide-react';

const SavedSnippets = () => {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchSavedSnippets = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/snippets');
        const saved = data.filter(s => s.saves.includes(user._id));
        setSnippets(saved);
      } catch (error) {
        console.error('Error fetching saved snippets', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchSavedSnippets();
    }
  }, [user]);

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto w-full">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-5 mb-10 relative overflow-hidden transition-colors">
        <div className="absolute top-1/2 left-32 w-64 h-64 bg-primary-400/10 dark:bg-primary-500/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
        
        <div className="bg-primary-50 dark:bg-primary-500/10 p-4 rounded-2xl text-primary-600 dark:text-primary-400 hidden md:block border border-primary-100 dark:border-primary-500/20 shadow-sm z-10">
          <Bookmark size={32} />
        </div>
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Saved Snippets</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">Your personalized collection of useful code snippets to reference later.</p>
        </div>
      </div>

      {/* Content */}
      <div className="animate-fade-in-up animation-delay-200">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white dark:bg-slate-900 h-[380px] rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800"></div>
            ))}
          </div>
        ) : snippets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {snippets.map((snippet) => (
              <SnippetCard key={snippet._id} snippet={snippet} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 border-dashed flex flex-col items-center">
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-full mb-6 border border-slate-100 dark:border-slate-700 shadow-sm">
              <Bookmark size={48} strokeWidth={1.5} className="text-slate-300 dark:text-slate-500" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">Your library is empty</h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-md mx-auto mb-8 leading-relaxed">
              You haven't bookmarked any snippets yet. Browse the community library to find code you'd like to keep handy.
            </p>
            <Link to="/" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2">
              <Compass size={20} /> Explore Snippets
            </Link>
          </div>
        )}
      </div>

    </div>
  );
};

export default SavedSnippets;
