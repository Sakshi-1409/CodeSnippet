import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import SnippetCard from '../components/SnippetCard';
import { AuthContext } from '../context/AuthContext';
import { Plus, LayoutDashboard, Code, Sparkles, TerminalSquare } from 'lucide-react';

const Dashboard = () => {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMySnippets = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/snippets');
        const mySnippets = data.filter(s => s.user?._id === user._id);
        setSnippets(mySnippets);
      } catch (error) {
        console.error('Error fetching dashboard snippets', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchMySnippets();
    }
  }, [user]);

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto w-full">
      {/* Modern Header */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center mb-10 relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary-400/20 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex items-center gap-5 text-center md:text-left mb-6 md:mb-0">
          <div className="hidden md:flex bg-primary-50 dark:bg-primary-500/10 p-4 rounded-2xl text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-500/20 shadow-sm">
            <TerminalSquare size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Welcome back, {user?.name?.split(' ')[0]}!</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">Manage your snippets and track your personal knowledge base.</p>
          </div>
        </div>
        
        <div className="relative z-10 w-full md:w-auto">
          <Link
            to="/create"
            className="w-full md:w-auto bg-primary-600 hover:bg-primary-700 text-white px-7 py-3.5 rounded-xl font-bold transition-all shadow-lg hover:shadow-primary-500/20 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Plus size={20} strokeWidth={2.5} /> Create Snippet
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="animate-fade-in-up animation-delay-200">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
          <Code size={20} className="text-primary-500" /> My Snippets <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-sm px-2 py-0.5 rounded-full">{snippets.length}</span>
        </h2>
        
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
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 border-dashed flex flex-col items-center transition-colors">
            <div className="bg-primary-50 dark:bg-primary-500/10 p-6 rounded-full mb-6 border border-primary-100 dark:border-primary-500/20 shadow-sm">
              <Sparkles size={40} className="text-primary-500 dark:text-primary-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">You haven't created any snippets</h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-md mx-auto mb-8 leading-relaxed">Share your first piece of brilliantly written code with the community and start building your library.</p>
            <Link to="/create" className="bg-slate-900 dark:bg-primary-600 hover:bg-slate-800 dark:hover:bg-primary-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md transform hover:-translate-y-0.5 flex items-center gap-2">
              <Plus size={20} /> Create your first snippet
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
