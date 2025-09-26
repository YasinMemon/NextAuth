"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

interface UserData {
  user: {
    id: string;
    name: string;
    email: string;
  };
}

const ProfilePage = () => {
  const router = useRouter();
  const [userData, setUserData] = React.useState<UserData | null>(null);
  const [loading, setLoading] = React.useState(true);

  const handleLogout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/users/logout", { method: "GET" });
      const data = await res.json();
      console.log(data);

      if (data.success) {
        router.push("/login");
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const getUserData = async () => {
      try {
        const res = await fetch("/api/users/me", { method: "GET" });
        const data = await res.json();
        setUserData(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    getUserData();
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1>Profile Page</h1>
      {loading ? (
        <p>Loading user data...</p>
      ) : !userData ? (
        <p>No user data available.</p>
      ) : (
        <div>
          <p>User ID: {userData.user?.id}</p>
          <p>Name: {userData.user?.name}</p>
          <p>Email: {userData.user?.email}</p>
        </div>
      )}
      <form onSubmit={handleLogout}>
        <button
          type="submit"
          className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Logout
        </button>
      </form>
    </div>
  );
};

export default ProfilePage
