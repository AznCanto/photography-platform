
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {

    const router = useRouter();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function register(e: React.FormEvent) {

        e.preventDefault();
        setError("");

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/register/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username,
                        email,
                        password
                    })
                }
            );

            if (response.ok) {
                router.push("/login");
            } else {
                const data = await response.json();
                setError(JSON.stringify(data));
            }
        } catch {
            setError("Unable to connect to the server");
        }
    }

    return (
        <main className="max-w-md mx-auto p-8">

            <h1 className="text-3xl font-bold mb-6">
                Create Account
            </h1>

            <form onSubmit={register} className="space-y-4">

                <input
                    className="border p-3 w-full rounded"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />

                <input
                    className="border p-3 w-full rounded"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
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
                    Register
                </button>

                <p className="text-red-500">{error}</p>

            </form>

            <a href="/login">Already have an account?</a>

        </main>
    );
}
