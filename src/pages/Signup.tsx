import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { addUser, userKeys } from "../api/userApi";
import { Link } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const addUserMutation = useMutation(
    {
      mutationFn: addUser,
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: userKeys.all });
        setStatusMessage("User created successfully");
        setTimeout(() => setStatusMessage(null), 1200);
      },
      onError: (error) => {
        console.error("Error creating user:", error);
        setStatusMessage("Error creating user");
        setTimeout(() => setStatusMessage(null), 1200);
      },
      onMutate: () => {
        setStatusMessage("Creating user...");
      },
    },
    queryClient
  );

  const validPassword = !!(
    formData.password &&
    formData.confirmPassword &&
    formData.password === formData.confirmPassword
  );
  const formFilled = !!(
    formData.username &&
    formData.password &&
    formData.confirmPassword
  );
  const isDiabled = !formFilled || !validPassword;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    const newUser = {
      username: formData.username,
      password: formData.password,
    };

    addUserMutation.mutate(newUser);

    setFormData({
      username: "",
      password: "",
      confirmPassword: "",
    });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 py-12 px-4">
      {statusMessage && (
        <div className="mb-4 p-4 w-full max-w-md text-center text-sm text-white bg-blue-600 shadow-xl rounded-lg">
          {statusMessage}
        </div>
      )}
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <form onSubmit={handleSignup} className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              name="username"
              placeholder="e.g. John Smith"
              value={formData.username}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-lg shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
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
                onChange={handleChange}
                placeholder="••••••••••••"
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

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showPasswordConfirm ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••••••"
                required
                className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border"
              />
              <button
                type="button"
                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                aria-label={showPasswordConfirm ? "Hide" : "Show"}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                {showPasswordConfirm ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {/* Password mismatch warning */}
            {!validPassword && formData.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">
                Passwords do not match
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isDiabled}
            className="w-full flex justify-center items-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer shadow hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-700"
          >
            Signup
          </button>
        </form>
        {/* Login Link */}
        <div className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
