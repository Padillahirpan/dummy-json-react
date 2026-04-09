import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { authAPI } from "../services/api";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import LoadingSpinner from "../components/common/LoadingSpinner";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setApiError("");

    try {
      const response = await authAPI.login(
        formData.username,
        formData.password,
      );
      setAuth(response.data, response.data.token);
      navigate("/", { replace: true });
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (apiError) setApiError("");
  };

  return (
    <div className="min-h-screen bg-grey-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-grey-900 mb-2">
            Sign in to your account
          </h1>
          <p className="text-sm text-grey-600">
            Welcome back! Please enter your details.
          </p>
        </div>

        {/* Login Card */}
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            {apiError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
                {apiError}
              </div>
            )}

            <Input
              label="Username"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={errors.username}
              placeholder="Enter your username"
              required
              autoComplete="username"
            />

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-grey-700">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`
                    w-full px-3 py-2 pr-10
                    font-sans text-sm
                    bg-white border border-grey-300 rounded-md
                    transition-colors duration-200
                    placeholder:text-grey-400
                    focus:outline-none focus:ring-2 focus:ring-grey-200 focus:border-grey-500
                    ${errors.password ? "border-red-500 focus:ring-red-100 focus:border-red-500" : ""}
                  `}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-grey-400 hover:text-grey-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={2} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={2} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-grey-900 border-grey-300 rounded focus:ring-grey-400"
                />
                <span className="ml-2 text-sm text-grey-600">Remember me</span>
              </label>
              <a href="#" className="text-sm text-grey-700 hover:text-grey-900">
                Forgot password?
              </a>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <LoadingSpinner size="sm" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-grey-200">
            <p className="text-sm text-grey-600 text-center mb-3">
              Demo credentials
            </p>
            <div className="bg-grey-50 rounded-md p-3 space-y-1 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-grey-600">Username:</span>
                <code className="bg-white px-2 py-1 rounded text-grey-900 text-xs border border-grey-200">
                  emilys
                </code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-grey-600">Password:</span>
                <code className="bg-white px-2 py-1 rounded text-grey-900 text-xs border border-grey-200">
                  emilyspass
                </code>
              </div>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-grey-600 mt-6">
          Don't have an account?{" "}
          <a
            href="/register"
            className="font-medium text-grey-900 hover:text-grey-700"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
