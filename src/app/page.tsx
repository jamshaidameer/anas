"use client"

import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      {/* Profile Section */}
      <div className="flex flex-col items-center bg-black/50 p-6 rounded-2xl shadow-lg">
        <Image
          src="/a2.jpg"
          alt="My Picture"
          width={150}
          height={150}
          className="rounded-full shadow-xl border-4 border-white"
        />
        <h1 className="text-3xl font-bold mt-4">Jamshaid Ameer</h1>
        <p className="text-gray-200">Frontend Developer</p>
      </div>

      {/* Navigation Boxes */}
      <div className="grid grid-cols-3 gap-6 mt-12">
        <Link href="/about">
          <div className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-4 rounded-xl shadow-lg cursor-pointer text-center font-semibold">
            About
          </div>
        </Link>
        <Link href="/contact">
          <div className="bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-xl shadow-lg cursor-pointer text-center font-semibold">
            Contact
          </div>
        </Link>
        <Link href="/services">
          <div className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-4 rounded-xl shadow-lg cursor-pointer text-center font-semibold">
            Services
          </div>
        </Link>
      </div>
    </main>
  )
}
