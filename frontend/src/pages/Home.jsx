import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import SnippetCard from '../components/SnippetCard';
import { Code2, Sparkles, ArrowRight, Layers, Zap, Globe } from 'lucide-react';

const Home = () => {
  const [featuredSnippets, setFeaturedSnippets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        // Just fetch latest 6 snippets for the landing page
        const { data } = await api.get(`/snippets`);
        setFeaturedSnippets(data.slice(0, 6)); 
      } catch (error) {
        console.error('Error fetching snippets', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Dynamic Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[40%] -right-[10%] w-[800px] h-[800px] rounded-full bg-primary-600/30 blur-[120px] mix-blend-overlay"></div>
          <div className="absolute top-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-indigo-600/30 blur-[100px] mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAzNHYtbGgtaHZpMmgtMnYyaDJ2LTJoLTh2MmgtMnYtaDJ2LTJoLTJ2MmgtdjIyaDJ2LTRoMjZ2NGgydi0yMmgtMnYyaC0yeiIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjAzNCIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-blue-200 text-sm font-bold mb-8 shadow-2xl">
            <Sparkles size={16} className="text-yellow-400" />
            <span>The ultimate code library for modern teams</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
            Build faster with <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-indigo-400 to-cyan-400">
              reusable code snippets.
            </span>
          </h1>
          
          <p className="mt-4 max-w-2xl mx-auto text-xl md:text-2xl text-slate-400 font-medium mb-12 leading-relaxed">
            Discover, save, and share high-quality boilerplate code, configurations, and functional snippets across any language.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 relative z-10">
            <Link to="/register" className="w-full sm:w-auto bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-primary-500/50 transform hover:-translate-y-1 text-lg flex items-center justify-center gap-2">
              Explore Snippets <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md px-8 py-4 rounded-xl font-bold transition-all shadow-lg transform hover:-translate-y-1 text-lg flex items-center justify-center gap-2">
              Log in to your account
            </Link>
          </div>
        </div>

        {/* Browser Mockup Decoration */}
        <div className="max-w-5xl mx-auto mt-20 relative z-10 px-4 sm:px-6 hidden md:block">
          <div className="rounded-t-2xl bg-slate-800 border border-slate-700 p-4 shadow-2xl flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <div className="mx-auto w-1/2 h-6 bg-slate-900 rounded-md text-center text-xs text-slate-500 flex items-center justify-center font-mono">snippetshare.com/discover</div>
          </div>
          <div className="h-64 bg-slate-900 border-x border-b border-slate-700 rounded-b-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
            <pre className="p-8 text-sm text-slate-300 font-mono opacity-60">
              <code>{`function connectDatabase() {
  mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }).then(() => {
    console.log("Database connected successfully 🚀");
  }).catch(err => {
    console.error("Connection failed", err);
  });
}`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Why developers love SnippetShare</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">Everything you need to manage your personal knowledge base.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-shadow">
              <div className="bg-primary-100 dark:bg-primary-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Layers className="text-primary-600 dark:text-primary-400 w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Organize Anything</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Tag and categorize your snippets so you never lose that one perfect configuration file again.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-shadow">
              <div className="bg-indigo-100 dark:bg-indigo-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="text-indigo-600 dark:text-indigo-400 w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Lightning Fast</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Search your entire library in milliseconds. Copy to clipboard with a single click.</p>
            </div>
            
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-shadow">
              <div className="bg-cyan-100 dark:bg-cyan-500/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                <Globe className="text-cyan-600 dark:text-cyan-400 w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Share with the World</h3>
              <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Publish your snippets publicly and help thousand of other developers solve the same problem.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Snippets Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
                <Code2 className="text-primary-500 w-8 h-8"/> 
                Featured Snippets
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Discover what the community is building today.</p>
            </div>
            <Link to="/register" className="text-primary-600 dark:text-primary-400 font-bold hover:underline flex items-center gap-1">
              View all snippets <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white dark:bg-slate-800 h-80 rounded-3xl"></div>
              ))}
            </div>
          ) : featuredSnippets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredSnippets.map((snippet) => (
                <SnippetCard key={snippet._id} snippet={snippet} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-500 dark:text-slate-400">Loading the best snippets...</p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default Home;
