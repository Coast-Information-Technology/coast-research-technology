"use client";

import { useState } from "react";

export default function RecoveryForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      // UI only until account recovery is connected. Keep the email on this device.
      event.currentTarget.reset();
      setSubmitted(true);
    }}>
      <label htmlFor="recovery-email" className="block font-semibold">Email address</label>
      <input id="recovery-email" type="email" autoComplete="email" required
        onChange={() => setSubmitted(false)}
        className="mt-2 w-full rounded-lg border border-slate-400 bg-white px-4 py-3 text-slate-950 focus:outline-purple-700" />
      <button type="submit" className="mt-5 w-full rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white hover:bg-purple-900">
        Recover my password
      </button>
      <div role="status" aria-live="polite">
        {submitted && <p className="mt-5 leading-7">If an account exists for that email address, we’ll send a password reset link to it.</p>}
      </div>
    </form>
  );
}
