
import React, { useEffect, useState } from "react";
import { UserCircle } from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user, getProfile } = useAuth();

  const [profile, setProfile] = useState(user || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();

        setProfile(data?.data ?? data ?? user ?? null);

      } catch (error) {
        console.error("Unable to load profile:", error);
        setProfile(user || null);

      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const fields = [
    ["Username", profile?.username],
    ["Email", profile?.email],
    ["Gender", profile?.gender],
    ["Phone", profile?.phone],
    ["Address", profile?.address],
    ["City", profile?.city],
    ["District", profile?.district],
    ["State", profile?.state],
    ["Country", profile?.country],
  ];

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to your admin dashboard.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

        <div className="flex items-center justify-between mb-6">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              My Complete Profile
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Your personal account information.
            </p>
          </div>

          <div className="bg-indigo-100 p-3 rounded-xl">
            <UserCircle className="text-indigo-600" size={24} />
          </div>

        </div>

        {loading ? (

          <p className="text-gray-500 py-5">
            Loading profile...
          </p>

        ) : profile ? (

          <div className="grid md:grid-cols-2 gap-6">

            {fields.map(([label, value]) => (
              <div
                key={label}
                className="border-b border-gray-100 pb-3"
              >

                <p className="text-sm text-gray-500">
                  {label}
                </p>

                <p className="font-semibold text-slate-800 mt-1">
                  {value || "Not Updated"}
                </p>

              </div>
            ))}

          </div>

        ) : (

          <p className="text-gray-500">
            Profile information is not available.
          </p>

        )}

      </div>

    </div>
  );
};

export default Dashboard;
