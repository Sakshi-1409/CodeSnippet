import { Code2, Github, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group inline-flex">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-2 rounded-xl group-hover:shadow-lg transition-transform transform group-hover:-translate-y-0.5">
                <Code2 className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
                SnippetShare
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed max-w-sm mb-6">
              The modern platform for developers to discover, save, and share high-quality reusable code snippets. Build faster together.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-full transition-colors">
                <Github size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-full transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 rounded-full transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 uppercase text-sm tracking-wider">Product</h3>
            <ul className="space-y-3 font-medium text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Explore</Link></li>
              <li><Link to="/login" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Pricing (Free)</Link></li>
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Features</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 uppercase text-sm tracking-wider">Legal & Docs</h3>
            <ul className="space-y-3 font-medium text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact Support</a></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
            &copy; {new Date().getFullYear()} SnippetShare. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            Made with <span className="text-rose-500">❤️</span> by Developers
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
