"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

interface UserData {
  user: {
    id: string;
    name: string;
    email: string;
  };
}

const Profile = () => {
  const router = useRouter();
  const [userData, setUserData] = React.useState<UserData | null>(null);
  const [loading, setLoading] = React.useState(false);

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

  const getUserData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/users/me", { method: "GET" });
      const data = await res.json();
      setUserData(data);
      console.log(data)
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1>Profile Page</h1>
      {loading ? (
        <p>Loading...</p>
      ) : !userData ? (
        <p>No user data fetched yet.</p>
      ) : (
        <div>
          <Link className="text-blue-500" href={`/profile/${userData.user?.id}`}>View Profile</Link>
          <p>Name: {userData.user?.name}</p>
          <p>Email: {userData.user?.email}</p>
        </div>
      )}
      <button
        onClick={getUserData}
        className="bg-blue-500 cursor-pointer text-white px-4 py-2 rounded mb-4"
      >
        Get User Data
      </button>
      {/* <div className="mb-4">
        {userData && (
          <pre className="bg-gray-100 p-4 rounded">
            {JSON.stringify(userData, null, 2)}
          </pre>
        )}
      </div> */}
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

export default Profile;
