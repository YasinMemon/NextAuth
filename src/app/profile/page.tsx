"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { use } from "react";

const Profile = () => {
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

  const getUserData = async () => {
    try {
      const res = await fetch("/api/users/me", { method: "GET" });
      const data = await res.json();
      setUserData(data);
      console.log(data)
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1>Profile Page</h1>
      {userData === "Nothing" ? 
      (<p>No user data fetched yet.</p> ) : 
      <Link className="text-blue-500" href={`/profile/${userData.user.id}`}>View Profile</Link>
      }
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
