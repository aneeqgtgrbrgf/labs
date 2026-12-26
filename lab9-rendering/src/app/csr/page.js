"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CSRPage() {
  const [currentTime, setCurrentTime] = useState("Loading...");

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleString());
    };

    updateTime();

    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="container">
      <div className="card">
        <h1>Client-Side Rendering (CSR)</h1>

        <p>
          This page updates its content inside the browser
          using JavaScript.
        </p>

        <h3>Browser Current Time:</h3>

        <p className="result">{currentTime}</p>

        <p>
          The time updates automatically every second.
        </p>

        <Link href="/">← Back to Home</Link>
      </div>
    </main>
  );
}
