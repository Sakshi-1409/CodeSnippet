import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Mail, Lock, User, Code2, Sparkles, CheckCircle2, XCircle } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const passwordsMatch = password && confirmPassword && password === confirmPassword;
  const passwordError = confirmPassword && password !== confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!passwordsMatch) {
      toast.error('Passwords do not match');
      return;
    }
    
    try {
      setLoading(true);
      await register(name, email, password);
      toast.success('Registration successful! Welcome.');
      navigate('/welcome');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex bg-background dark:bg-slate-950 transition-colors">
      
      {/* Left Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative">
        <div className="max-w-md w-full animate-fade-in-up">
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">Create an account</h1>
            <p className="text-slate-500 dark:text-slate-400 font-medium">Join the developer community today.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <User className="h-5 w-5" />
                </div>
                <input
                  type="text"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder-slate-400 dark:text-white shadow-sm"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  type="email"
                  required
                  className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder-slate-400 dark:text-white shadow-sm"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  required
                  minLength={6}
                  className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all placeholder-slate-400 dark:text-white shadow-sm"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Confirm Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  type="password"
                  required
                  className={`w-full pl-11 pr-10 py-3 bg-white dark:bg-slate-900 border rounded-xl focus:ring-2 outline-none transition-all placeholder-slate-400 dark:text-white shadow-sm ${
                    passwordError ? 'border-red-300 focus:ring-red-500' : 
                    passwordsMatch ? 'border-green-300 focus:ring-green-500' : 'border-slate-200 dark:border-slate-800 focus:ring-primary-500'
                  }`}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  {passwordsMatch && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                  {passwordError && <XCircle className="h-5 w-5 text-red-500" />}
                </div>
              </div>
              {passwordError && <p className="text-red-500 text-xs mt-1 font-medium">Passwords do not match</p>}
            </div>

            <button
              type="submit"
              disabled={loading || passwordError}
              className="w-full flex justify-center items-center gap-2 mt-4 py-3.5 px-4 rounded-xl text-white bg-primary-600 hover:bg-primary-700 font-bold transition-all shadow-lg transform hover:-translate-y-0.5 disabled:opacity-70 disabled:transform-none"
            >
              {loading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Create Account</>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-medium text-slate-600 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 dark:text-primary-400 font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side: Illustration */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-primary-600/30 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[20%] left-[10%] w-[600px] h-[600px] bg-indigo-600/30 rounded-full blur-[100px]"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmZiZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] [mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)]"></div>
        </div>

        <div className="relative z-10 w-full max-w-lg">
          <div className="glass-dark border border-white/10 p-10 rounded-3xl shadow-2xl backdrop-blur-2xl">
            <div className="bg-primary-500/20 p-4 rounded-2xl w-max mb-8 border border-primary-500/30">
              <Sparkles className="w-8 h-8 text-primary-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
              A smarter way to organize your programming knowledge.
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Stop reinventing the wheel. Save your best code snippets, share them with the world, and build software faster.
            </p>
            
            <div className="flex items-center gap-4 border-t border-slate-700/50 pt-8">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-blue-500"></div>
                <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-emerald-500"></div>
                <div className="w-10 h-10 rounded-full border-2 border-slate-800 bg-purple-500"></div>
              </div>
              <div>
                <div className="flex gap-1 text-yellow-400 text-sm">★★★★★</div>
                <div className="text-slate-400 text-xs font-medium mt-1">Trusted by 10,000+ developers</div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Register;
