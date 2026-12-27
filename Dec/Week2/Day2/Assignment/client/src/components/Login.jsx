import { User, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const baseUrl = import.meta.env.VITE_BASE_URL;

    const handelSubmit = async (e) => {

    e.preventDefault();

    setMessage("");
    setMessageType("");
    setErrors({});

    const cleanUsername = username.trim();

    if (!cleanUsername || !password) {
        setMessage("Please enter username and password");
        setMessageType("error");
        return;
    }

    const posturl = `${baseUrl}/login/`;

    const payload = {
        username: cleanUsername,
        password: password
    };

    try {

        setLoading(true);

        console.log("Login URL:", posturl);
        console.log("Login Payload:", {
            username: cleanUsername,
            passwordLength: password.length
        });

        const res = await axios.post(
            posturl,
            payload,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Login API Response:", res.data);

        if (res.data.status === true && res.data.token) {

            localStorage.setItem("token", res.data.token);

            setMessage("Login successful!");
            setMessageType("success");

            setUsername("");
            setPassword("");

            navigate("/profile", { replace: true });

        } else {

            setMessage(
                res.data.message || "Invalid username or password"
            );

            setMessageType("error");

        }

    } catch (err) {

        console.log("Login Error:", err.response?.data || err.message);

        setMessage(
            err.response?.data?.message ||
            "Unable to connect to the server"
        );

        setMessageType("error");

    } finally {

        setLoading(false);

    }
};
    return (
        <div
            className="min-h-screen w-full flex items-center  px-5 sm:px-10 lg:px-40
            bg-cover bg-center bg-no-repeat
            bg-[url('/loginpage.png')]"
        >
            <div className="w-full max-w-[470px] rounded-[30px]
    sm:p-10
    bg-white/20
    backdrop-blur-xl
    border border-white/40
    shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
                <h1 className="mb-3 text-center text-3xl font-semibold tracking-tight text-[#302719]">
                    Welcome Back
                </h1>
                <p className="mb-9 text-center text-sm text-[#867a6c]">
                    Login to access your account.
                </p>
                <form
                    onSubmit={handelSubmit}
                    className="space-y-5"
                    autoComplete="off"
                >
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#302719]">
                            Username
                        </label>
                        <div className="flex items-center border-b border-white/60 px-1 transition focus-within:border-[#59a51c]">
                            <User className="mr-4 h-5 w-5 text-black/70" />
                            <input
                                type="text"
                                name="username"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                autoComplete="off"
                                className="w-full bg-transparent py-4 text-sm text-white
        outline-none placeholder:text-black/50"
                                required
                            />
                        </div>
                        {errors.username && (
                            <p className="mt-1 text-xs text-red-600">
                                {Array.isArray(errors.username)
                                    ? errors.username.join(", ")
                                    : errors.username}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#302719]">
                            Password
                        </label>
                        <div className="flex items-center border-b border-white/60 px-1 transition focus-within:border-[#59a51c]">
                            <Lock className="mr-4 h-5 w-5 text-black/70" />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                className="w-full bg-transparent py-4 text-sm text-white
        outline-none placeholder:text-black/50"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-white/70"
                            >
                                {showPassword ? (
                                    <EyeOff className="h-5 w-5" />
                                ) : (
                                    <Eye className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="mt-1 text-xs text-red-600">
                                {Array.isArray(errors.password)
                                    ? errors.password.join(", ")
                                    : errors.password}
                            </p>
                        )}
                    </div>
                    {message && (
                        <p className={`rounded-lg p-3 text-center text-sm ${messageType === "success"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-600"
                            }`}>
                            {message}
                        </p>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-3 w-full rounded-xl bg-[#59a51c] py-4 font-semibold text-white shadow-sm transition duration-300 hover:bg-[#478a14] hover:shadow-md active:scale-[0.98] disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-[#c9b9aa]"></div>
                    <span className="text-sm text-[#938779]">
                        or
                    </span>
                    <div className="h-px flex-1 bg-[#c9b9aa]"></div>
                </div>
                <p className="mt-7 text-center text-sm text-[#554a3e]">
                    Don't have an account?
                    <Link
                        to="/register"
                        className="ml-1 cursor-pointer font-semibold text-[#59a51c] hover:underline"
                    >
                        Create Account
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
