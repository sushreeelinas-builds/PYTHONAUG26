import React, { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  Activity,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
  const { user, getProfile } = useAuth();

  const [profile, setProfile] = useState(user);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (error) {
        console.error("Unable to load profile:", error);
      }
    };

    loadProfile();
  }, []);

  const stats = [
    {
      title: "Total Users",
      value: "1,250",
      icon: <Users size={25} />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Active Users",
      value: "980",
      icon: <UserCheck size={25} />,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Activities",
      value: "450",
      icon: <Activity size={25} />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Admin Status",
      value: "Active",
      icon: <ShieldCheck size={25} />,
      color: "bg-orange-100 text-orange-600",
    },
  ];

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
    <div>

      <h1 className="text-3xl font-bold text-slate-800">
        Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome to your admin dashboard.
      </p>

      {/* Statistics */}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-sm"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${item.color}`}>
              {item.icon}
            </div>

            <p className="text-gray-500 mt-4">{item.title}</p>

            <h2 className="text-2xl font-bold mt-1">
              {item.value}
            </h2>
          </div>
        ))}

      </div>

      {/* Profile */}

      <div className="bg-white rounded-xl shadow-sm mt-8 p-6">

        <h2 className="text-xl font-bold text-slate-800 mb-6">
          My Complete Profile
        </h2>

        {profile ? (
          <div className="grid md:grid-cols-2 gap-6">

            {fields.map(([label, value]) => (
              <div
                key={label}
                className="border-b border-gray-100 pb-3"
              >
                <p className="text-sm text-gray-500">{label}</p>

                <p className="font-semibold text-slate-800 mt-1">
                  {value || "Not Updated"}
                </p>
              </div>
            ))}

          </div>
        ) : (
          <p className="text-gray-500">Loading profile...</p>
        )}

      </div>

    </div>
  );
};

export default Dashboard;