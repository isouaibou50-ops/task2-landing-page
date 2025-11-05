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
    } catch (err) {
      console.error(err);
      alert("Submission failed");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>Enter your email to give my dog a treat 🐶</h1>
      {!submitted ? (
        <div>
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "0.5rem", fontSize: "1rem" }}
          />
          <button
            onClick={handleSubmit}
            style={{ marginLeft: "0.5rem", padding: "0.5rem 1rem" }}
          >
            Submit
          </button>
        </div>
      ) : (
        <DogAnimation />
      )}
    </div>
  );
}
