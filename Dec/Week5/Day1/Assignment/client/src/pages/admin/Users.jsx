import React from "react";
import { Users, Mail } from "lucide-react";

const users = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@gmail.com",
    role: "User",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sneha Das",
    email: "sneha@gmail.com",
    role: "Editor",
    status: "Active",
  },
];

const UsersPage = () => {
  return (
    <div>

      <div className="flex items-center gap-3 mb-8">
        <Users size={30} className="text-indigo-600" />

        <div>
          <h1 className="text-3xl font-bold">Users</h1>
          <p className="text-gray-500">
            Manage and view user information.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>

            {users.map((user) => (
              <tr key={user.id} className="border-t">

                <td className="p-4">{user.id}</td>

                <td className="p-4 font-medium">
                  {user.name}
                </td>

                <td className="p-4">
                  <span className="flex items-center gap-2">
                    <Mail size={16} />
                    {user.email}
                  </span>
                </td>

                <td className="p-4">{user.role}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

              </tr>
            ))}

          </tbody>
        </table>

      </div>
    </div>
  );
};

export default UsersPage;