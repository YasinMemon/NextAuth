"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { use, useEffect } from "react";

const ProfilePage = () => {
  const router = useRouter();
  const [userData, setUserData] = React.useState<any>("Nothing");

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
      }
    }

    getUserData();
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1>Profile Page</h1>
      {userData === "Nothing" ? 
      (<p>No user data fetched yet.</p> ) : 
      (<div>
        {userData.user.id}
      </div>)
      }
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
