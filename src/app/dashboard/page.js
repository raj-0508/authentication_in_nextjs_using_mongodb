"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setUser(data.user);
        else router.push("/login");
      });
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="w-full max-w-2xl bg-white rounded-lg shadow p-6 mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      {user ? (
        <div className="space-y-4">
          <p className="text-lg">
            Welcome, <span className="font-medium">{user.name}</span>
          </p>
          {user.image?.url && (
            <div className="relative w-24 h-24">
              <Image
                src={user.image.url}
                alt="avatar"
                fill
                sizes="96px"
                className="rounded-full object-cover"
              />
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 border rounded">
              <p className="text-sm text-gray-500">Mobile</p>
              <p className="font-medium break-all">{user.mobile || "-"}</p>
            </div>
            <div className="p-3 border rounded">
              <p className="text-sm text-gray-500">DOB</p>
              <p className="font-medium">
                {user.dob ? new Date(user.dob).toDateString() : "-"}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="bg-gray-800 text-white rounded px-4 py-2 w-full sm:w-auto"
          >
            Logout
          </button>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
