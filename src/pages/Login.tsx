import { useQueryClient, useMutation } from "@tanstack/react-query";
import { EyeOff, Eye } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { login } = useAuth();

  const userLoginMutation = useMutation(
    {
      mutationFn: ({ username, password }: typeof formData) =>
        login(username, password),
      onSuccess: (user) => {
        if (user) {
          setStatusMessage("Login successful");
          setTimeout(() => setStatusMessage(null), 1200);
          setFormData({ username: "", password: "" });
          setTimeout(() => navigate("/todo"), 1200);
        } else {
          setStatusMessage("Login failed: Invalid username or password");
          setTimeout(() => setStatusMessage(null), 1200);
          throw new Error("Invalid username or password");
        }
      },
      onError: () => {
        setStatusMessage("Invalid username or password");
      },
      onMutate: () => {
        setStatusMessage("Logging in...");
      },
    },
    queryClient
  );

  const formFilled = !!(formData.username && formData.password);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    userLoginMutation.mutate(formData);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 py-12 px-4">
      {statusMessage && (
        <div className="mb-4 p-4 w-full max-w-md text-center text-sm text-white bg-blue-600 shadow-xl rounded-lg">
          {statusMessage}
        </div>
      )}
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="e.g. John Snow"
              value={formData.username}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border"
            />
          </div>
          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                placeholder="••••••••••••"
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide" : "Show"}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={!formFilled}
            className="w-full flex justify-center items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer shadow hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-700"
          >
            Login
          </button>
        </form>
        {/* Signup Link */}
        <div className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
}
