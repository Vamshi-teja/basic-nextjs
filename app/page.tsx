"use client";
import { useState } from "react";
import {useRouter } from "next/navigation";


export default function Homepage(){
  const [name, setName] =useState<string>("");
  const router=useRouter();

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        Home Page
      </h1>

      <input
        className="border p-2 w-full"
        placeholder="Enter username"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
      className="mt-4 bg-black text-white px-4 py-2"
      onClick={()=> router.push(`/base/${name}`)}
      >
        Go to profile
      </button>
    </div>
  )
}
