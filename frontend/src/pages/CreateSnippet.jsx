import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { Code, BookOpen, Hash, Terminal } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';

const CreateSnippet = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isDarkMode } = useContext(ThemeContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tags = tagsStr.split(',').map(tag => tag.trim()).filter(tag => tag);
    
    try {
      setLoading(true);
      await api.post('/snippets', {
        title,
        description,
        language,
        code,
        tags
      });
      toast.success('Snippet created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create snippet');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950">
      
      {/* Sticky Header / Editor Tabs (VS Code style) */}
      <div className="sticky top-16 z-30 flex items-center justify-between px-6 py-3 bg-[#1e1e1e] border-b border-[#2d2d2d] shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex space-x-2 mr-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex items-center gap-2 bg-[#2d2d2d] px-4 py-1.5 rounded text-slate-300 font-mono text-sm border-t-2 border-primary-500">
            <Terminal size={14} className="text-primary-400" />
            <span>Untitled-{language}.{language === 'javascript' ? 'js' : language === 'react' ? 'jsx' : language === 'python' ? 'py' : 'txt'}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="text-slate-400 hover:text-white font-medium text-sm transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-primary-600 hover:bg-primary-500 text-white px-5 py-2 rounded font-bold text-sm transition-colors shadow-sm disabled:opacity-50"
          >
            {loading ? 'Committing...' : 'Publish (⌘ + Enter)'}
          </button>
        </div>
      </div>

      <div className="flex-grow flex flex-col lg:flex-row h-[calc(100vh-120px)] animate-fade-in-up overflow-hidden">
        
        {/* Editor Area */}
        <div className="w-full lg:w-2/3 h-full flex flex-col bg-[#1e1e1e] relative">
          {/* Line numbers fake gutter */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-[#1e1e1e] border-r border-[#2d2d2d] flex flex-col items-end py-6 pr-2 text-[#6e7681] font-mono text-sm select-none pointer-events-none">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className="leading-relaxed">{i + 1}</div>
            ))}
          </div>
          
          <textarea
            required
            className="w-full h-full p-6 pl-16 bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm leading-relaxed focus:outline-none resize-none selection:bg-[#264f78]"
            placeholder="// Write your code here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck="false"
          ></textarea>
        </div>

        {/* Sidebar Properties Panel (VS Code specific style) */}
        <div className="w-full lg:w-1/3 h-full overflow-y-auto bg-[#252526] border-l border-[#2d2d2d] p-6 text-[#cccccc]">
          <h2 className="text-xs font-bold text-[#cccccc] tracking-widest uppercase mb-6 px-1">Snippet Properties</h2>
          
          <form id="snippet-form" onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#a5a5a5] mb-2 px-1">
                 TITLE
              </label>
              <input
                type="text"
                required
                placeholder="e.g., File Upload Hook"
                className="w-full px-3 py-2 bg-[#3c3c3c] border border-[#3c3c3c] rounded focus:border-[#007acc] focus:outline-none text-sm placeholder-[#7a7a7a] transition-colors"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#a5a5a5] mb-2 px-1">
                LANGUAGE
              </label>
              <select
                className="w-full px-3 py-2 bg-[#3c3c3c] border border-[#3c3c3c] rounded focus:border-[#007acc] focus:outline-none text-sm transition-colors text-white"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="react">React (JSX)</option>
                <option value="html">HTML/CSS</option>
                <option value="bash">Bash Script</option>
                <option value="sql">SQL Query</option>
                <option value="other">Other / Plain Text</option>
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#a5a5a5] mb-2 px-1">
                 TAGS (comma separated)
              </label>
              <input
                type="text"
                placeholder="react, hooks, util"
                className="w-full px-3 py-2 bg-[#3c3c3c] border border-[#3c3c3c] rounded focus:border-[#007acc] focus:outline-none text-sm placeholder-[#7a7a7a] transition-colors"
                value={tagsStr}
                onChange={(e) => setTagsStr(e.target.value)}
              />
            </div>

            <div className="flex-grow flex flex-col">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#a5a5a5] mb-2 px-1">
                 DESCRIPTION
              </label>
              <textarea
                required
                rows="6"
                placeholder="Documentation for this snippet..."
                className="w-full px-3 py-2 bg-[#3c3c3c] border border-[#3c3c3c] rounded focus:border-[#007acc] focus:outline-none text-sm placeholder-[#7a7a7a] transition-colors resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
            
          </form>
        </div>

      </div>
    </div>
  );
};

export default CreateSnippet;
