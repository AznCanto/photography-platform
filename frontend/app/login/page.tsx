
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {

    const router = useRouter();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function login(e: React.FormEvent) {

        e.preventDefault();
        setError("");

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/login/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("token", data.token);
                router.push("/dashboard");
            } else {
                setError("Invalid username or password");
            }
        } catch {
            setError("Unable to connect to the server");
        }
    }

    return (
        <main className="max-w-md mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Login
            </h1>

            <form onSubmit={login} className="space-y-4">

                <input
                    className="border p-3 w-full rounded"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />

                <input
                    className="border p-3 w-full rounded"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />

                <button className="bg-blue-600 text-white p-3 w-full rounded">
                    Login
                </button>

                <p className="text-red-500">{error}</p>

            </form>

            <a href="/register">Create an account</a>

        </main>
    );
}
