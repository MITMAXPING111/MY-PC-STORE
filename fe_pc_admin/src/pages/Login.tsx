import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle, 
  Cpu, 
  Monitor, 
  HardDrive, 
  CircuitBoard, 
  CheckCircle, 
  BarChart3, 
  ShieldCheck 
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password, rememberMe);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Email hoặc mật khẩu không đúng');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-grid"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '-2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '-4s' }}></div>
        
        {/* Floating Icons */}
        <div className="absolute top-1/4 left-1/4 animate-float">
          <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-700/50">
            <Cpu className="w-8 h-8 text-red-500" />
          </div>
        </div>
        <div className="absolute top-1/3 right-1/4 animate-float-delayed">
          <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-700/50">
            <Monitor className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-float" style={{ animationDelay: '-1s' }}>
          <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-700/50">
            <HardDrive className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-float-delayed" style={{ animationDelay: '-2s' }}>
          <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl border border-gray-700/50">
            <CircuitBoard className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
          {/* Logo */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-3">
              <div className="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-2xl px-4 py-2 rounded-xl tracking-tighter">
                TECH<span className="text-yellow-300">PC</span>
              </div>
              <span className="text-gray-500 text-lg font-medium">Admin Panel</span>
            </div>
          </div>
          
          {/* Headline */}
          <h1 className="text-4xl xl:text-5xl font-semibold text-white tracking-tight mb-6 leading-tight">
            Quản lý cửa hàng<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">thông minh & hiệu quả</span>
          </h1>
          
          <p className="text-gray-400 text-lg mb-10 max-w-md leading-relaxed">
            Hệ thống quản trị toàn diện giúp bạn theo dõi đơn hàng, sản phẩm và khách hàng một cách dễ dàng.
          </p>
          
          {/* Features */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <span className="text-gray-300">Quản lý đơn hàng realtime</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-500" />
              </div>
              <span className="text-gray-300">Báo cáo doanh thu chi tiết</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-purple-500" />
              </div>
              <span className="text-gray-300">Bảo mật đa lớp</span>
            </div>
          </div>
        </div>
        
        {/* Bottom Stats */}
        <div className="absolute bottom-0 left-0 right-0 p-8 xl:p-12">
          <div className="flex items-center gap-8 xl:gap-12">
            <div>
              <p className="text-3xl font-semibold text-white tracking-tight">2,500+</p>
              <p className="text-gray-500 text-sm">Đơn hàng/tháng</p>
            </div>
            <div className="w-px h-12 bg-gray-700"></div>
            <div>
              <p className="text-3xl font-semibold text-white tracking-tight">156+</p>
              <p className="text-gray-500 text-sm">Sản phẩm</p>
            </div>
            <div className="w-px h-12 bg-gray-700"></div>
            <div>
              <p className="text-3xl font-semibold text-white tracking-tight">99.9%</p>
              <p className="text-gray-500 text-sm">Uptime</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 xl:w-2/5 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-xl px-3 py-1.5 rounded-lg tracking-tighter">
                TECH<span className="text-yellow-300">PC</span>
              </div>
              <span className="text-gray-400 font-medium">Admin</span>
            </div>
          </div>
          
          {/* Welcome Text */}
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight mb-2">
              Chào mừng trở lại
            </h2>
            <p className="text-gray-500">Đăng nhập để tiếp tục quản lý cửa hàng</p>
          </div>
          
          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@techpc.vn"
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition"
                  required
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mật khẩu</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900 transition">
                  Ghi nhớ đăng nhập
                </span>
              </label>
              <a href="#" className="text-sm text-red-600 hover:text-red-700 font-medium transition">
                Quên mật khẩu?
              </a>
            </div>
            
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            
            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white py-3 rounded-xl text-sm font-medium transition shadow-lg shadow-red-500/25 hover:shadow-red-500/40 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Đang đăng nhập...</span>
                </>
              ) : (
                <>
                  <span>Đăng nhập</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
          
          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Chưa có tài khoản?{' '}
              <a href="#" className="text-red-600 hover:text-red-700 font-medium transition">
                Liên hệ quản trị viên
              </a>
            </p>
          </div>
          
          {/* Security Badge */}
          <div className="mt-8 flex items-center justify-center gap-2 text-gray-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs">Được bảo vệ bởi SSL 256-bit</span>
          </div>
        </div>
      </div>
    </div>
  );
};

