import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Smartphone,
  CheckCircle,
  Shield,
  ArrowLeft
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { showErrorAlert, showSuccessAlert, showLoadingAlert, closeAlert } from '@/utils/alerts';
import { COMPANY_NAME } from '@/utils/constants';
import Swal from 'sweetalert2';

export function OtpVerificationPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isOtpVerified, verifyOtp } = useAuthStore();
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [otpLoading, setOtpLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    } else if (isOtpVerified) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, isOtpVerified, navigate]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    
    setOtp(newOtp);
    
    // Focus last filled input or first empty one
    const lastIndex = Math.min(pastedData.length - 1, 5);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete OTP',
        text: 'Please enter all 6 digits!',
        confirmButtonColor: '#063970',
        customClass: {
          popup: 'rounded-none',
          confirmButton: 'py-3 px-6 text-base font-semibold'
        }
      });
      return;
    }

    setOtpLoading(true);

    try {
      const success = await verifyOtp(otpString);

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
        Swal.fire({
          icon: 'error',
          title: 'Verification Failed',
          text: 'Invalid OTP! Please try again.',
          confirmButtonColor: '#063970',
          customClass: {
            popup: 'rounded-none',
            confirmButton: 'py-3 px-6 text-base font-semibold'
          }
        });
        setOtp(Array(6).fill(''));
        inputRefs.current[0]?.focus();
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'An error occurred during verification',
        confirmButtonColor: '#063970',
        customClass: {
          popup: 'rounded-none',
          confirmButton: 'py-3 px-6 text-base font-semibold'
        }
      });
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResendOtp = () => {
    setOtp(Array(6).fill(''));
    Swal.fire({
      icon: 'success',
      title: 'OTP Resent!',
      html: `
        <div class="text-center mt-2">
          <p class="text-gray-600 mb-2">New OTP sent to</p>
          <p class="text-base font-bold text-[#063970]">+91 XXXXX XX789</p>
        </div>
      `,
      timer: 2000,
      showConfirmButton: false,
      confirmButtonColor: '#063970',
    });
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 sm:p-4" style={{ fontFamily: "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif" }}>
      
      {/* Main Container - Compact Tile Style */}
      <div className="w-full max-w-5xl bg-white shadow-xl overflow-hidden flex flex-col lg:flex-row min-h-screen sm:min-h-[500px]">
        
        {/* LEFT SIDE - Info Section */}
        <div className="lg:w-2/5 bg-[#063970] relative overflow-hidden flex items-center justify-center p-6 lg:p-8">
          {/* Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-5 w-40 h-40 bg-white/5 transform rotate-12"></div>
            <div className="absolute bottom-10 right-5 w-32 h-32 bg-white/5 transform -rotate-12"></div>
            
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-6 grid-rows-6 h-full w-full gap-3">
                {[...Array(36)].map((_, i) => (
                  <div key={i} className="bg-white"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center lg:text-left w-full">
            {/* Icon */}
            <div className="mb-4 flex justify-center lg:justify-start">
              <div className="relative">
                <div className="absolute inset-0 bg-green-500 transform translate-x-1 translate-y-1"></div>
                <div className="relative w-14 h-14 bg-white border-2 border-green-500 flex items-center justify-center">
                  <Smartphone className="text-green-600" size={28} strokeWidth={2.5} />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-xl lg:text-2xl font-extrabold text-white leading-tight tracking-wide">
                Secure
              </h1>
              <h2 className="text-2xl lg:text-3xl font-extrabold text-white leading-tight tracking-wider">
                VERIFICATION
              </h2>
            </div>

            {/* Security Info */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-white/90 bg-white/5 p-2 backdrop-blur-sm">
                <Shield size={16} />
                <div className="text-left">
                  <p className="text-xs font-semibold tracking-wide">Encrypted</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-white/90 bg-white/5 p-2 backdrop-blur-sm">
                <CheckCircle size={16} />
                <div className="text-left">
                  <p className="text-xs font-semibold tracking-wide">Two-Factor Auth</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - OTP Form */}
        <div className="lg:w-3/5 bg-white p-6 lg:p-8 flex items-center justify-center">
          <div className="w-full max-w-sm">
            
            {/* Header */}
            <div className="mb-6">
              <div className="text-center">
                <h3 className="text-xl font-extrabold text-gray-900 mb-2 tracking-wide" style={{ letterSpacing: '0.05em' }}>
                  MOBILE VERIFICATION
                </h3>
                <div className="h-0.5 w-20 bg-green-600 mx-auto"></div>
                <p className="text-xs text-gray-600 mt-2 font-medium">
                  Enter 6-digit OTP sent to
                </p>
                <p className="text-sm font-bold text-[#063970] mt-1 tracking-wide">
                  +91 XXXXX XX789
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* OTP INPUT BOXES - LARGER & MORE VISIBLE */}
              <div className="flex justify-center gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold bg-white border-2 border-gray-300 focus:outline-none focus:border-[#063970] focus:ring-2 focus:ring-[#063970]/20 transition-all"
                    style={{ fontFamily: "'SF Mono', 'Monaco', 'Consolas', monospace" }}
                  />
                ))}
              </div>

              {/* VERIFY BUTTON */}
              <button
                type="submit"
                disabled={otpLoading}
                className="w-full bg-[#063970] hover:bg-[#052d5a] text-white font-bold py-3 px-4 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed transform hover:translate-y-[-1px] text-sm uppercase tracking-widest"
                style={{ letterSpacing: '0.1em' }}
              >
                {otpLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle size={18} />
                    <span>Verify & Login</span>
                  </div>
                )}
              </button>

              {/* RESEND OTP */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="text-xs text-[#063970] hover:text-[#084a8a] font-bold hover:underline transition-colors uppercase"
                >
                  Resend OTP
                </button>
              </div>

              {/* BACK BUTTON */}
              <div className="text-center pt-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="text-xs text-gray-600 hover:text-gray-900 font-semibold transition-colors uppercase inline-flex items-center gap-1"
                >
                  <ArrowLeft size={12} />
                  Back to Login
                </button>
              </div>
            </form>

            {/* Footer */}
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-400">{COMPANY_NAME}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}