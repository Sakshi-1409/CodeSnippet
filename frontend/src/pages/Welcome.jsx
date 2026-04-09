import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, Code2, Bookmark, LayoutDashboard, ArrowRight } from 'lucide-react';

const Welcome = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 py-12 transition-colors">
      <div className="max-w-2xl w-full">
        {/* Confetti / Badge effect */}
        <div className="flex justify-center mb-8 animate-fade-in-up">
          <div className="relative">
            <div className="absolute inset-0 bg-primary-500 blur-[40px] opacity-30 rounded-full"></div>
            <div className="relative bg-gradient-to-tr from-primary-600 to-indigo-600 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl border-4 border-white dark:border-slate-800">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 rounded-3xl p-8 sm:p-12 text-center animate-fade-in-up animation-delay-200">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-indigo-500">{user?.name?.split(' ')[0] || 'Developer'}!</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-lg mx-auto mb-10 leading-relaxed">
            Your account has been successfully created. You're now ready to join the community and build your personal code library.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            <Link to="/create" className="group text-left p-5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-all">
              <div className="bg-white dark:bg-slate-800 w-10 h-10 rounded-full flex items-center justify-center mb-3 shadow-sm border border-slate-100 dark:border-slate-700 text-primary-500 group-hover:scale-110 transition-transform">
                <Code2 size={20} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400">Share a Snippet</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Publish your first piece of code.</p>
            </Link>

            <Link to="/" className="group text-left p-5 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all">
              <div className="bg-white dark:bg-slate-800 w-10 h-10 rounded-full flex items-center justify-center mb-3 shadow-sm border border-slate-100 dark:border-slate-700 text-indigo-500 group-hover:scale-110 transition-transform">
                <Bookmark size={20} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">Explore Library</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Find and fork useful snippets.</p>
            </Link>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex justify-center">
            <Link to="/dashboard" className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 px-8 py-3.5 rounded-xl font-bold transition-all shadow-md hover:shadow-xl transform hover:-translate-y-0.5">
              <LayoutDashboard size={18} /> Go to my Dashboard <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
