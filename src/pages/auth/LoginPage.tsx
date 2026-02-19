import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Smartphone,
  CheckCircle,
  Users,
  Shield,
  Building2,
  Mail,
  Lock
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { showErrorAlert, showLoadingAlert, closeAlert } from '@/utils/alerts';
import { COMPANY_NAME } from '@/utils/constants';
import Swal from 'sweetalert2';

export default function LoginPage() {

  const navigate = useNavigate();
  const { login, verifyOtp, isAuthenticated, isOtpVerified } = useAuthStore();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpLoading, setOtpLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && isOtpVerified) {
      navigate('/dashboard', { replace: true });
    } else if (isAuthenticated && !isOtpVerified) {
      navigate('/verify-otp', { replace: true });
    }
  }, [isAuthenticated, isOtpVerified, navigate]);

  // ✅ SweetAlert Configuration
  const showAlert = (icon: 'success' | 'error' | 'warning' | 'info', title: string, text: string) => {
    Swal.fire({
      icon: icon,
      title: title,
      text: text,
      confirmButtonColor: '#063970',
      background: '#ffffff',
      customClass: {
        title: 'text-xl font-bold',
        popup: 'rounded-none',
        confirmButton: 'py-3 px-6 text-base font-semibold'
      }
    });
  };

  //  HANDLE OTP INPUT
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`) as HTMLInputElement;
      nextInput?.focus();
    }
  };

  // ✅ HANDLE OTP BACKSPACE
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`) as HTMLInputElement;
      prevInput?.focus();
    }
  };

  // ✅ HANDLE OTP PASTE
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split('');
    while (newOtp.length < 6) newOtp.push('');
    setOtp(newOtp.slice(0, 6));

    const focusIndex = Math.min(pastedData.length, 5);
    setTimeout(() => {
      const input = document.getElementById(`otp-${focusIndex}`) as HTMLInputElement;
      input?.focus();
    }, 0);
  };

  // ✅ LOGIN FUNCTION
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      showAlert('warning', 'Missing Fields', 'Please enter both username and password');
      return;
    }

    setIsLoading(true);

    try {
      const success = await login(username, password);

      if (success) {
        // Get the phone number from the user object in store or response
        const userMobile = useAuthStore.getState().user?.mobile || 'XXXXXXXXXX';
        const maskedMobile = `+91 XXXXX XX${userMobile.slice(-3)}`;

        await Swal.fire({
          icon: 'success',
          title: 'Credentials Verified!',
          html: `
            <div class="text-center mt-2">
              <p class="text-gray-600 text-base mb-3">OTP sent to your registered mobile</p>
              <div class="bg-[#063970]/5 py-3 px-4 inline-block">
                <p class="text-lg font-bold text-[#063970]">${maskedMobile}</p>
              </div>
              <p class="text-sm text-gray-500 mt-4">Demo OTP: <span class="font-bold text-green-600">123456</span></p>
            </div>
          `,
          timer: 2000,
          showConfirmButton: false,
          confirmButtonColor: '#063970',
        });

        setShowOtpBox(true);

        setTimeout(() => {
          const firstInput = document.getElementById('otp-0') as HTMLInputElement;
          firstInput?.focus();
        }, 100);
      } else {
        showAlert('error', 'Login Failed', 'Invalid username or password!');
      }
    } catch (error: any) {
      showAlert('error', 'Login Error', error.message || 'An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ VERIFY OTP FUNCTION
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    const otpCode = otp.join('');

    if (otpCode.length !== 6) {
      showAlert('warning', 'Incomplete OTP', 'Please enter all 6 digits!');
      return;
    }

    setOtpLoading(true);

    try {
      const success = await verifyOtp(otpCode);

      if (success) {
        await Swal.fire({
          icon: 'success',
          title: 'Login Successful!',
          text: 'Welcome to HR Dashboard',
          timer: 1500,
          showConfirmButton: false,
          confirmButtonColor: '#063970',
        });

        navigate('/dashboard', { replace: true });
      } else {
        showAlert('error', 'Verification Failed', 'Invalid OTP! Please try again.');
        setOtp(['', '', '', '', '', '']);
        const firstInput = document.getElementById('otp-0') as HTMLInputElement;
        firstInput?.focus();
      }
    } catch (error) {
      showAlert('error', 'Error', 'Something went wrong during verification');
    } finally {
      setOtpLoading(false);
    }
  };

  // ✅ RESEND OTP
  const handleResendOtp = () => {
    setOtp(['', '', '', '', '', '']);
    Swal.fire({
      icon: 'success',
      title: 'OTP Resent Successfully!',
      html: `
        <div class="text-center mt-2">
          <p class="text-gray-600 mb-2">New OTP sent to</p>
          <p class="text-lg font-bold text-[#063970]">+91 XXXXX XX789</p>
          <p class="text-sm text-gray-500 mt-3">Demo OTP: <span class="font-bold text-green-600">123456</span></p>
        </div>
      `,
      timer: 2500,
      showConfirmButton: false,
      confirmButtonColor: '#063970',
    });
    setTimeout(() => {
      const firstInput = document.getElementById('otp-0') as HTMLInputElement;
      firstInput?.focus();
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 sm:p-4">

      {/* Main Container - Tile Style (No Border Radius) */}
      <div className="w-full max-w-6xl bg-white shadow-xl overflow-hidden flex flex-col lg:flex-row min-h-screen sm:min-h-[600px]">

        {/* LEFT SIDE - Welcome Section */}
        <div className="lg:w-1/2 bg-[#063970] relative overflow-hidden flex items-center justify-center p-6 lg:p-12">
          {/* Background Pattern - Tile Style */}
          <div className="absolute inset-0">
            {/* Geometric Shapes - Square */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 transform rotate-12"></div>
            <div className="absolute top-40 right-10 w-48 h-48 bg-white/5 transform -rotate-12"></div>
            <div className="absolute bottom-20 left-20 w-56 h-56 bg-white/5 transform rotate-45"></div>
            <div className="absolute bottom-10 right-16 w-40 h-40 bg-white/5 transform -rotate-45"></div>

            {/* Diagonal Lines Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-1 bg-white transform -rotate-45 origin-top-left"></div>
              <div className="absolute top-20 left-0 w-full h-1 bg-white transform -rotate-45 origin-top-left"></div>
              <div className="absolute top-40 left-0 w-full h-1 bg-white transform -rotate-45 origin-top-left"></div>
              <div className="absolute top-60 left-0 w-full h-1 bg-white transform -rotate-45 origin-top-left"></div>
            </div>

            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-8 grid-rows-8 h-full w-full gap-4">
                {[...Array(64)].map((_, i) => (
                  <div key={i} className="bg-white"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center lg:text-left w-full">
            {/* Welcome Text */}
            <div className="space-y-4">
              <h1 className="text-3xl lg:text-4xl font-black text-white leading-tight tracking-tight">
                Hello!
              </h1>
              <h2 className="text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                Have a<br />GOOD DAY
              </h2>
            </div>

            {/* Info Cards */}
            <div className="mt-10 space-y-3">
              <div className="flex items-center gap-3 text-white/90 bg-white/5 p-3 backdrop-blur-sm">
                <Building2 size={20} />
                <div className="text-left">
                  <p className="text-xs font-bold">HR Dashboard</p>
                  <p className="text-xs text-white/70">Management Portal</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-white/90 bg-white/5 p-3 backdrop-blur-sm">
                <Shield size={20} />
                <div className="text-left">
                  <p className="text-xs font-bold">Secure Access</p>
                  <p className="text-xs text-white/70">256-bit Encryption</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Login Form */}
        <div className="lg:w-1/2 bg-white p-6 lg:p-12 flex items-center justify-center">
          <div className="w-full max-w-md">

            {!showOtpBox ? (
              // ===== LOGIN FORM =====
              <div>
                {/* Header */}
                <div className="mb-8">
                  {/* Logo + Title in SAME LINE */}
                  <div className="flex items-center gap-4 mb-3">

                    {/* Professional Logo */}
                    <div className="relative">
                      {/* Background Layer */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#063970] to-[#084a8a] transform translate-x-1.5 translate-y-1.5"></div>
                      {/* Main Logo */}
                      <div className="relative w-14 h-14 bg-white border-3 border-[#063970] flex items-center justify-center">
                        <Users className="text-[#063970]" size={28} strokeWidth={2.5} />
                      </div>
                    </div>

                    {/* Title */}
                    <div>
                      <h2 className="text-2xl font-black text-gray-900 tracking-tight">
                        HR DASHBOARD
                      </h2>
                      <p className="text-sm text-gray-600 font-medium">
                        Administrator Access
                      </p>
                    </div>

                  </div>

                  {/* Divider */}
                  <div className="h-1 w-32 bg-[#063970]"></div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* USERNAME */}
                  <div>
                    <label htmlFor="username" className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-wider">
                      Username
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        className="w-full px-4 py-3 pl-10 bg-white border-2 border-gray-300 focus:outline-none focus:border-[#063970] transition-all text-sm font-medium"
                      />
                    </div>
                  </div>

                  {/* PASSWORD */}
                  <div>
                    <label htmlFor="password" className="block text-xs font-bold text-gray-800 mb-2 uppercase tracking-wider">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-3 pl-10 bg-white border-2 border-gray-300 focus:outline-none focus:border-[#063970] transition-all text-sm font-medium pr-12"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#063970] transition-colors"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    <div className="text-right mt-2">
                      <button
                        type="button"
                        className="text-xs text-[#063970] hover:underline font-bold uppercase tracking-wide"
                      >
                        Forgot password?
                      </button>
                    </div>
                  </div>

                  {/* LOGIN BUTTON */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#063970] hover:bg-[#052d5a] text-white font-black py-3.5 px-4 transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed transform hover:translate-y-[-2px] text-base uppercase tracking-widest"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Verifying...</span>
                      </div>
                    ) : (
                      'LOGIN'
                    )}
                  </button>
                </form>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t-2 border-gray-200">
                  <p className="text-xs text-gray-600 text-center">
                    Demo credentials: any email and password
                  </p>
                </div>
              </div>
            ) : (
              // ===== OTP VERIFICATION FORM =====
              <div>
                <div className="mb-8">
                  {/* OTP Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 transform translate-x-1.5 translate-y-1.5"></div>
                      <div className="relative w-20 h-20 bg-white border-3 border-green-600 flex items-center justify-center">
                        <Smartphone className="text-green-600" size={36} strokeWidth={2.5} />
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <div className="text-center">
                    <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">
                      MOBILE VERIFICATION
                    </h3>
                    <div className="h-1 w-24 bg-green-600 mx-auto"></div>
                    <p className="text-xs text-gray-600 mt-3 mb-1">
                      Enter the 6-digit OTP sent to
                    </p>
                    <p className="text-base font-bold text-[#063970]">
                      +91 XXXXX XX{useAuthStore.getState().user?.mobile?.slice(-3) || '789'}
                    </p>
                    <p className="text-xs text-gray-500 mt-2 font-semibold">
                      Demo OTP: <span className="font-black text-green-600">123456</span>
                    </p>
                  </div>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  {/* OTP INPUT BOXES */}
                  <div className="flex justify-center gap-2">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        onPaste={index === 0 ? handleOtpPaste : undefined}
                        className="w-11 h-12 sm:w-12 sm:h-14 text-center text-2xl font-black bg-white border-3 border-gray-300 focus:outline-none focus:border-[#063970] transition-all"
                      />
                    ))}
                  </div>

                  {/* VERIFY BUTTON */}
                  <button
                    type="submit"
                    disabled={otpLoading}
                    className="w-full bg-[#063970] hover:bg-[#052d5a] text-white font-black py-3.5 px-4 transition-all duration-300 shadow-lg hover:shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed transform hover:translate-y-[-2px] text-base uppercase tracking-widest"
                  >
                    {otpLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Verifying...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <CheckCircle size={20} />
                        <span>Verify & Login</span>
                      </div>
                    )}
                  </button>

                  {/* RESEND OTP */}
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-xs text-[#063970] hover:text-[#084a8a] font-bold hover:underline transition-colors uppercase tracking-wide"
                    >
                      Resend OTP
                    </button>
                  </div>

                  {/* BACK BUTTON */}
                  <div className="text-center pt-3 border-t-2 border-gray-200">
                    <button
                      type="button"
                      onClick={() => {
                        setShowOtpBox(false);
                        setOtp(['', '', '', '', '', '']);
                      }}
                      className="text-xs text-gray-600 hover:text-gray-900 font-bold transition-colors uppercase tracking-wide"
                    >
                      ← Back to Login
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}