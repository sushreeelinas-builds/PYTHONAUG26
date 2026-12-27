import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, CircleUserRound } from "lucide-react";
import axios from "axios";

function Profile() {
    const navigate = useNavigate();
    const [loggingOut, setLoggingOut] = useState(false);
    const [message, setMessage] = useState("");

    const baseUrl = import.meta.env.VITE_BASE_URL;

    const handleLogout = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        try {
            setLoggingOut(true);
            setMessage("");

            const res = await axios.post(
                baseUrl + "/logout/",
                {},
                {
                    headers: {
                        Authorization: `Token ${token}`
                    }
                }
            );

            if (res.data.status === true) {
                localStorage.removeItem("token");
                navigate("/login", { replace: true });
            } else {
                setMessage(res.data.message || "Logout failed");
            }

        } catch (err) {
            console.log("Logout Error:", err.response?.data);

            if (
                err.response?.status === 401 ||
                err.response?.status === 403
            ) {
                localStorage.removeItem("token");
                navigate("/login", { replace: true });
            } else {
                setMessage("Logout failed. Please try again.");
            }

        } finally {
            setLoggingOut(false);
        }
    };

    if (!localStorage.getItem("token")) {
        navigate("/login", { replace: true });
        return null;
    }

    return (

        <div
            className="min-h-screen w-full   text-center  px-5 sm:px-10 lg:px-40
            bg-cover bg-center bg-no-repeat
            bg-[url('/profile.jpg')]"
        >

    <div className="mb-6  flex justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#e5f1d9] shadow-md mt-40
        ">
            <CircleUserRound
                size={75}
                strokeWidth={1.5}
                className="text-[#59a51c]"
            />
        </div>
    </div>

    <h1 className="text-4xl sm:text-6xl font-bold text-white">
        Welcome to My Profile!
    </h1>

    <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        className="mt-10 inline-flex items-center gap-3 rounded-xl bg-[#59a51c] px-10 py-4 text-lg font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#478a14] disabled:opacity-60"
    >
        <LogOut className="h-5 w-5" />
        {loggingOut ? "Logging out..." : "Logout"}
    </button>

    {message && (
        <p className="mt-5 text-sm text-red-600">
            {message}
        </p>
    )}

</div>

    );
}

export default Profile;
