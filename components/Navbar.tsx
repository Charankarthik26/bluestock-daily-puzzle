"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Link from "next/link";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <nav className="w-full bg-zinc-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-lg">Bluestock</h1>

      <div className="space-x-6 text-sm text-gray-400 flex items-center">
        {user ? (
          <>
            <span className="text-white">{user.displayName}</span>
            <button
              onClick={() => signOut(auth)}
              className="hover:text-red-400"
            >
              Logout
            </button>
          </>
        ) : (
          <Link href="/login" className="hover:text-white">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
