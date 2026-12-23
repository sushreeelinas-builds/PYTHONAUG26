import { User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import axios from "axios";

function Register() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});

    const baseUrl = import.meta.env.VITE_BASE_URL;

    const handelSubmit = async (e) => {

        e.preventDefault();
        setMessage("");
        setErrors({});

        const posturl = baseUrl + "/register/";

        const payload = {
            username: username,
            email: email,
            password: password
        };

        try {
            const res = await axios.post(posturl, payload);
            console.log(res.data);

            if (res.data.status === true) {
                setMessage(res.data.message);

                if (res.data.token) {
                    localStorage.setItem("token", res.data.token);
                }
                setUsername("");
                setEmail("");
                setPassword("");

            } else {
                setMessage(res.data.message);
            }

        } catch (err) {
            console.log(err);
            if (err.response?.status === 400) {
                setErrors(err.response.data.errors || {});
            } else {
                setMessage("Something went wrong!");
            }
        }
    };

    return (
        <div
            className="min-h-screen w-full flex items-center justify-between px-5 sm:px-10 lg:px-20
    bg-fixed bg-cover bg-contain bg-no-repeat overflow-hidden
    bg-[url('https://static.vecteezy.com/system/resources/thumbnails/076/764/023/small/succulents-on-a-bookshelf-interior-decor-home-interior-design-concept-photo.jpeg')]"
        >
            <div className="hidden color-[#fff5e9] md:block max-w-xl text-white">
                <h1 className=" text-xl font-bold  lg:text-4xl mb-40">
                    Sprout
                </h1>
                <h1 className="mb-10 text-5xl font-bold  lg:text-6xl ">
                    Every big thing
                    <br />
                    starts small.
                </h1>
                <p className="text-lg font-medium text-white/90 lg:text-xl mb-90">
                    Register today and start growing with us.
                </p>
            </div>

            <div className="w-full max-w-[450px] rounded-[30px] bg-[#fff3e9]/95 p-7 shadow-2xl backdrop-blur-sm sm:p-10">
                <h1 className="mb-3 text-center text-3xl font-semibold tracking-tight text-[#302719]">
                    Create your account
                </h1>
                <p className="mb-9 text-center text-sm text-[#867a6c]">
                    Register and start your journey with us.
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
                        <div className="flex items-center rounded-xl bg-white px-4 transition focus-within:ring-2 focus-within:ring-[#59a51c]/30">
                            <User className="mr-3 h-5 w-5 text-[#867a6c]" />
                            <input
                                type="text"
                                name="username"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                autoComplete="off"
                                className="w-full bg-transparent py-4 text-sm text-[#302719] outline-none placeholder:text-[#a69d94]"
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
                            Email address
                        </label>
                        <div className="flex items-center rounded-xl bg-white px-4 transition focus-within:ring-2 focus-within:ring-[#59a51c]/30">
                            <Mail className="mr-3 h-5 w-5 text-[#867a6c]" />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-transparent py-4 text-sm text-[#302719] outline-none placeholder:text-[#a69d94]"
                                required
                            />
                        </div>
                        {errors.email && (
                            <p className="mt-1 text-xs text-red-600">
                                {Array.isArray(errors.email)
                                    ? errors.email.join(", ")
                                    : errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-[#302719]">
                            Password
                        </label>
                        <div className="flex items-center rounded-xl bg-white px-4 transition focus-within:ring-2 focus-within:ring-[#59a51c]/30">
                            <Lock className="mr-3 h-5 w-5 text-[#867a6c]" />
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                className="w-full bg-transparent py-4 text-sm text-[#302719] outline-none placeholder:text-[#a69d94]"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-[#867a6c]"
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
                        <p className="rounded-lg bg-green-50 p-3 text-center text-sm text-green-700">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="mt-3 w-full rounded-xl bg-[#59a51c] py-4 font-semibold text-white shadow-sm transition duration-300 hover:bg-[#478a14] hover:shadow-md active:scale-[0.98]"
                    >
                        Create Account
                    </button>
                </form>

                <div className="my-6 flex items-center gap-3">
                    <div className="h-px flex-1 bg-[#c9b9aa]"></div>
                    <span className="text-sm text-[#938779]">
                        or
                    </span>
                    <div className="h-px flex-1 bg-[#c9b9aa]"></div>
                </div>
                <button
                    type="button"
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-white py-4 text-sm font-medium text-[#302719] shadow-sm transition hover:bg-[#f8f5f1]"
                >
                    <span className="text-xl font-bold text-[#4285F4]">
                        G
                    </span>
                    Continue with Google
                </button>
                <p className="mt-7 text-center text-sm text-[#554a3e]">
                    Already have an account?
                    <a
                        href="/login"
                        className="ml-1 cursor-pointer font-semibold text-[#59a51c] hover:underline"
                    >
                        Log in
                    </a>
                </p>
            </div>
        </div>
    );
}

export default Register;
