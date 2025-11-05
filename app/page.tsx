"use client";

import { useState } from "react";
import DogAnimation from "./components/DogAnimation";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!email.includes("@")) {
      alert("Enter a valid email");
      return;
    }

    try {
      const res = await fetch("/api/submit-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) setSubmitted(true);
      else alert("Submission failed");
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white p-6">
      <h1 className="text-3xl md:text-5xl font-bold text-center mb-8">
        Enter your email to give my dog a treat 🐶
      </h1>

      {!submitted ? (
        <div className="flex flex-col md:flex-row items-center gap-4">
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 w-72 md:w-96"
          />
          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-all"
          >
            Submit
          </button>
        </div>
      ) : (
        <DogAnimation />
      )}

      <p className="mt-6 text-gray-500 text-sm md:text-base">
        We respect your privacy. Your email will not be shared.
      </p>
    </div>
  );
}
