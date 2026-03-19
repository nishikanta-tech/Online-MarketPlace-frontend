import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ setRole }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [timer, setTimer] = useState(0);
  const navigate = useNavigate();

  // Check session on component mount
  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    if (storedRole === 'admin') {
      navigate('/admin');
    } else if (storedRole === 'seller') {
      navigate('/sell');
    } else if (storedRole === 'user') {
      navigate('/user');
    }
  }, [navigate]);

  // Start countdown timer
  const startTimer = () => {
    setTimer(60);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Send OTP for password reset
  const handleSendResetOtp = (e) => {
    e.preventDefault();
    
    if (!resetEmail) {
      alert("Please enter your email address");
      return;
    }

    setIsLoading(true);
    
    axios.post('https://online-marketplace-yqlm.onrender.com/api/forgotPassword', { email: resetEmail })
      .then(res => {
        alert(res.data.message || "OTP sent to your email!");
        setIsOtpSent(true);
        startTimer();
      })
      .catch(err => {
        console.log(err);
        alert(err.response?.data?.message || "Failed to send OTP. Please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Reset password with OTP
  const handleResetPassword = (e) => {
    e.preventDefault();

    if (!resetOtp || resetOtp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    axios.post('https://online-marketplace-yqlm.onrender.com/api/resetPassword', {
      email: resetEmail,
      otp: resetOtp,
      newPassword: newPassword
    })
      .then(res => {
        alert(res.data.message || "Password reset successful!");
        setShowForgotPassword(false);
        setResetEmail("");
        setResetOtp("");
        setNewPassword("");
        setIsOtpSent(false);
      })
      .catch(err => {
        console.log(err);
        alert(err.response?.data?.message || "Password reset failed. Please try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    axios.post("https://online-marketplace-yqlm.onrender.com/api/login", formData)
      .then((res) => {
        localStorage.setItem("id", res.data.id);
        localStorage.setItem("name", res.data.name);
        localStorage.setItem("role", res.data.role);
         localStorage.setItem("email", res.data.email);
       localStorage.setItem("phone", res.data.phone);
         localStorage.setItem("address", res.data.address);
         localStorage.setItem("role", res.data.role);
       localStorage.setItem("dob", res.data.dob);
        localStorage.setItem("gender", res.data.gender);
        setRole(res.data.role);
        alert(res.data.message);
        
        // Navigate based on role
        switch (res.data.role) {
          case "admin":
            navigate("/admin");
            break;
          case "seller":
            navigate("/sell");
            break;
          case "user":
            navigate("/");
            break;
          default:
            navigate("/");
        }
      })
      .catch((err) => {
        console.log(err);
        alert(err.response?.data?.message || "Login failed. Please check your credentials.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Forgot Password Modal
  if (showForgotPassword) {
    return (
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
            Reset Your Password
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form className="space-y-6" onSubmit={isOtpSent ? handleResetPassword : handleSendResetOtp}>
            <div>
              <label htmlFor="resetEmail" className="block text-sm/6 font-medium text-gray-100">
                Email address
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="resetEmail"
                  name="resetEmail"
                  type="email"
                  placeholder="Enter your email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  disabled={isLoading || isOtpSent}
                  required
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                />
                {!isOtpSent && (
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="whitespace-nowrap rounded-md bg-green-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Send OTP
                  </button>
                )}
              </div>
            </div>

            {isOtpSent && (
              <>
                <div>
                  <label htmlFor="resetOtp" className="block text-sm/6 font-medium text-gray-100">
                    Enter OTP
                  </label>
                  <input
                    id="resetOtp"
                    name="resetOtp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={resetOtp}
                    onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    disabled={isLoading}
                    maxLength="6"
                    required
                    className="mt-2 block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  />
                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-sm text-gray-400">
                      {timer > 0 ? `Resend OTP in ${timer}s` : ""}
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="newPassword" className="block text-sm/6 font-medium text-gray-100">
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    name="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={isLoading}
                    minLength="6"
                    required
                    className="mt-2 block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Resetting...' : 'Reset Password'}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setShowForgotPassword(false);
                setResetEmail("");
                setResetOtp("");
                setNewPassword("");
                setIsOtpSent(false);
              }}
              className="w-full text-center text-sm text-indigo-400 hover:text-indigo-300"
            >
              Back to Login
            </button>
          </form>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Your Company"
            src="src/assets/company.png"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
            Sign in to your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form method="POST" className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  placeholder="Enter your Email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  disabled={isLoading}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                  Password
                </label>
                <div className="text-sm">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    Forgot password?
                  </button>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  disabled={isLoading}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Signing in...' : 'Sign in'}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{' '}
            <a href="/register" className="font-semibold text-indigo-400 hover:text-indigo-300">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;