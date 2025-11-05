"use client";

import { useState } from "react";
import DogAnimation from "./components/DogAnimation";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!email.includes("@")) {
      alert("Please enter a valid email.");
      return;
    }

    try {
      const res = await fetch("/api/submit-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) setSubmitted(true);
      else alert("Submission failed.");
    } catch (err) {
      console.error(err);
      alert("Submission failed.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 space-y-8">
      <h1 className="text-3xl md:text-5xl font-extrabold text-center text-primary drop-shadow-md">
        Give my dog a treat! 🐶
      </h1>

      {!submitted ? (
        <div className="flex flex-col md:flex-row items-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-72 md:w-96 p-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary transition"
          />
          <button
            onClick={handleSubmit}
            className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-md"
          >
            Submit
          </button>
        </div>
      ) : (
        <DogAnimation />
      )}

      <p className="text-gray-500 text-sm md:text-base text-center max-w-md">
        We respect your privacy. Your email will not be shared.
      </p>
    </div>
  );
}
