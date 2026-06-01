"use client";

import { useEffect, useState } from "react";

import { clearAccessToken, getAccessToken } from "@/lib/auth";
import { login } from "@/services/authService";
import { verifyLiveFace, VerifyFaceResponseSuccess } from "@/services/faceVerificationService";
import toast from "react-hot-toast";

export default function Home() {
  const [isAuthed, setIsAuthed] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [verificationResult, setVerificationResult] = useState<VerifyFaceResponseSuccess | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsAuthed(Boolean(getAccessToken()));
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ username, password });
      setIsAuthed(true);
      toast.success("Login successful!");
    } catch (e: any) {
      toast.error(e.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function onVerify() {
    if (!selectedFile) return toast.error("Select an image first");
    setLoading(true);
    setVerificationResult(null);
    setErrorMsg(null);
    try {
      const res = await verifyLiveFace(selectedFile);
      if (res.success) {
        setVerificationResult(res);
        toast.success("Face verified!");
      } else {
        setErrorMsg(res.message);
        toast.error(res.message);
      }
    } catch (e: any) {
      setErrorMsg("Verification failed");
      toast.error("Error connecting to server");
    } finally {
      setLoading(false);
    }
  }

  function onLogout() {
    clearAccessToken();
    setIsAuthed(false);
    window.location.reload();
  }

  if (!isAuthed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm space-y-6 rounded-2xl bg-white p-8 shadow-xl ring-1 ring-zinc-200">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold text-zinc-900">Login</h1>
            <p className="text-zinc-500 text-sm">Enter your credentials to access the dashboard</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Username</label>
              <input
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 p-2.5 text-zinc-900 focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 p-2.5 text-zinc-900 focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-zinc-900 py-3 text-white font-semibold hover:bg-zinc-800 disabled:opacity-50 transition-colors shadow-sm"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <header className="flex items-center justify-between border-b pb-6 border-zinc-200 dark:border-zinc-800">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">GeoFace Dashboard</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Manage employee attendance and verification</p>
          </div>
          <button onClick={onLogout} className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-100 transition-colors shadow-sm dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-50 dark:hover:bg-zinc-800">
            Logout
          </button>
        </header>

        <main className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
            <h2 className="text-lg font-semibold mb-4 text-zinc-900 dark:text-zinc-50">System Status</h2>
            <div className="space-y-3">
              <p className="flex justify-between text-zinc-600 dark:text-zinc-400 border-b border-zinc-100 dark:border-zinc-800 pb-2">
                <span>Attendance Status:</span>
                <span className="font-bold text-zinc-900 dark:text-zinc-50">
                  {verificationResult ? "Present" : "Waiting"}
                </span>
              </p>
              
              {verificationResult && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-green-700 dark:text-green-400">Attendance Marked</span>
                      <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                    </div>
                    <p className="text-sm text-green-800 dark:text-green-300 font-bold text-lg">
                      {verificationResult.matched_employee_name}
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                      ID: {verificationResult.matched_employee_id}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-tighter text-zinc-400">
                    <div className="p-2 rounded bg-zinc-50 dark:bg-zinc-800/50">
                      Distance: <span className="font-mono text-zinc-600 dark:text-zinc-300">{verificationResult.distance.toFixed(4)}</span>
                    </div>
                    <div className="p-2 rounded bg-zinc-50 dark:bg-zinc-800/50">
                      Threshold: <span className="font-mono text-zinc-600 dark:text-zinc-300">{verificationResult.threshold}</span>
                    </div>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/30">
                  <p className="text-sm text-red-700 dark:text-red-300 font-medium">{errorMsg}</p>
                </div>
              )}

              {!verificationResult && !errorMsg && (
                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30">
                  <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">Ready for verification</p>
                </div>
              )}
            </div>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
            <h2 className="text-lg font-semibold mb-4 text-zinc-900 dark:text-zinc-50">Verify Live Face</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-2">Select Image File</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
                  className="block w-full text-sm text-zinc-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-zinc-100 file:text-zinc-700 hover:file:bg-zinc-200 dark:file:bg-zinc-800 dark:file:text-zinc-300 cursor-pointer"
                />
              </div>
              <button
                onClick={onVerify}
                disabled={loading}
                className="w-full rounded-lg bg-zinc-900 py-3 text-white font-semibold hover:bg-zinc-800 disabled:opacity-50 transition-colors shadow-sm dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {loading ? "Verifying..." : "Verify Face"}
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
