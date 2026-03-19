import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    phone: "",
    address: "",
    gender: "",
    role: "user"
  });
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(0);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
  };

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

  // Send OTP to email
  const handleSendOtp = (e) => {
    e.preventDefault();
    
    // Validate required fields before sending OTP
    if (!formData.name ||
  !formData.email ||
  !formData.password ||
  !formData.phone ||
  !formData.address) {
      alert("Please fill in Name, Email, and Password first");
      return;
    }

    setIsLoading(true);
    
    axios.post('https://online-marketplace-yqlm.onrender.com/api/sendOTP', { email: formData.email })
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

  // Resend OTP
  const handleResendOtp = () => {
    if (timer > 0) return;
    
    setIsLoading(true);
    
    axios.post('https://online-marketplace-yqlm.onrender.com/api/sendOTP', { email: formData.email })
      .then(res => {
        alert(res.data.message || "OTP resent to your email!");
        startTimer();
      })
      .catch(err => {
        console.log(err);
        alert(err.response?.data?.message || "Failed to resend OTP.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Submit registration with OTP verification
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isOtpSent) {
      alert("Please send and verify OTP first");
      return;
    }

    if (!otp || otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);
    
    const registrationData = {
      ...formData,
      otp: Number(otp)
    };
    
    axios.post('https://online-marketplace-yqlm.onrender.com/api/register', registrationData)
      .then(res => {
        alert(res.data.message || "Registration successful!");
        navigate('/login');
      })
      .catch(err => {
        console.log(err);
        alert(err.response?.data?.message || "Registration failed. Please check your OTP and try again.");
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="Company logo"
            src="src/assets/company.png"
            className="mx-auto h-10 w-auto"
          />
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
            Create your account
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form method="POST" className="space-y-6" onSubmit={handleSubmit}>
            
            <div>
              <label htmlFor="name" className="block text-sm/6 font-medium text-gray-100">
                Name
              </label>
              <div className="mt-2">
                <input
                  id="name"
                  name="name"
                  placeholder="Enter Your Name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading || isOtpSent}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Email address
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="email"
                  name="email"
                  placeholder="Enter Your Email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  disabled={isLoading || isOtpSent}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  required
                />
                {!isOtpSent && (
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={isLoading || !formData.email}
                    className="whitespace-nowrap rounded-md bg-green-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Send OTP
                  </button>
                )}
              </div>
            </div>

            {isOtpSent && (
              <div>
                <label htmlFor="otp" className="block text-sm/6 font-medium text-gray-100">
                  Enter OTP
                </label>
                <div className="mt-2">
                  <input
                    id="otp"
                    name="otp"
                    placeholder="Enter 6-digit OTP"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    disabled={isLoading}
                    maxLength="6"
                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                    required
                  />
                  <div className="mt-2 flex justify-between items-center">
                    <span className="text-sm text-gray-400">
                      {timer > 0 ? `Resend OTP in ${timer}s` : "Didn't receive OTP?"}
                    </span>
                    {timer === 0 && (
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={isLoading}
                        className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 disabled:opacity-50"
                      >
                        Resend OTP
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                Password
              </label>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  placeholder="Enter Your Password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  disabled={isLoading || isOtpSent}
                  minLength="6"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="dob" className="block text-sm/6 font-medium text-gray-100">
                Date of Birth
              </label>
              <div className="mt-2">
                <input
                  id="dob"
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm/6 font-medium text-gray-100">
                Phone Number
              </label>
              <div className="mt-2">
                <input
                  id="phone"
                  name="phone"
                  placeholder="Enter Your Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isLoading}
                  pattern="[0-9]{10}"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="gender" className="block text-sm/6 font-medium text-gray-100">
                Gender
              </label>
              <div className="mt-2">
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="address" className="block text-sm/6 font-medium text-gray-100">
                Address
              </label>
              <div className="mt-2">
                <textarea
                  id="address"
                  name="address"
                  placeholder="Enter Your Address"
                  value={formData.address}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  rows="3"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="role" className="block text-sm/6 font-medium text-gray-100">
                Register as
              </label>
              <div className="mt-2">
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 disabled:opacity-50"
                  required
                >
                  <option value="user">User</option>
                  <option value="seller">Seller</option>
                  {/* <option value="admin">Admin</option> */}
                </select>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading || !isOtpSent}
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Already have an account?{' '}
            <a href="/login" className="font-semibold text-indigo-400 hover:text-indigo-300">
              Sign in here
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;