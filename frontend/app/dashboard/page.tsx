
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Photo {
    id: number;
    title: string;
    image: string;
    uploaded_at: string;
}

const API = process.env.NEXT_PUBLIC_API_URL;

export default function Dashboard() {

    const router = useRouter();

    const [photos, setPhotos] = useState<Photo[]>([]);
    const [title, setTitle] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [error, setError] = useState("");

    async function getPhotos() {

        const token = localStorage.getItem("token");

        if (!token) {
            router.push("/login");
            return;
        }

        try {
            const response = await fetch(
                `${API}/photos/`,
                {
                    headers: {
                        Authorization: `Token ${token}`
                    }
                }
            );

            if (response.ok) {
                setPhotos(await response.json());
            } else if (response.status === 401) {
                localStorage.removeItem("token");
                router.push("/login");
            } else {
                setError("Unable to load photos");
            }
        } catch {
            setError("Unable to connect to the server");
        }
    }

    useEffect(() => {
        getPhotos();
    }, []);

    async function uploadPhoto(e: React.FormEvent) {

        e.preventDefault();
        setError("");

        if (!image) return;

        const token = localStorage.getItem("token");

        const formData = new FormData();

        formData.append("title", title);
        formData.append("image", image);

        try {
            const response = await fetch(
                `${API}/photos/`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Token ${token}`
                    },
                    body: formData
                }
            );

            if (response.ok) {
                setTitle("");
                setImage(null);
                await getPhotos();
            } else {
                setError("Image upload failed");
            }
        } catch {
            setError("Unable to connect to the server");
        }
    }

    async function logout() {

        const token = localStorage.getItem("token");

        try {
            const response = await fetch(
                `${API}/logout/`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Token ${token}`
                    }
                }
            );

            if (response.ok || response.status === 401) {
                localStorage.removeItem("token");
                router.push("/login");
            } else {
                setError("Logout failed");
            }
        } catch {
            setError("Unable to connect to the server");
        }
    }

    return (
        <main className="max-w-6xl mx-auto p-8">

            <div className="flex justify-between mb-8">

                <h1 className="text-3xl font-bold">
                    My Photo Library
                </h1>

                <button onClick={logout}>
                    Logout
                </button>

            </div>

            <form
                onSubmit={uploadPhoto}
                className="border rounded p-6 mb-8 space-y-4"
            >

                <h2 className="text-xl font-bold">
                    Upload Photograph
                </h2>

                <input
                    className="border p-2 w-full"
                    placeholder="Photo title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />

                <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={e =>
                        setImage(e.target.files?.[0] || null)
                    }
                    required
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 rounded"
                >
                    Upload
                </button>

            </form>

            <p className="text-red-500">{error}</p>

            <h2 className="text-xl font-bold mb-4">
                Your Photos ({photos.length})
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                {photos.map(photo => (

                    <div
                        key={photo.id}
                        className="border rounded overflow-hidden"
                    >

                        <img
                            src={photo.image}
                            alt={photo.title}
                            className="w-full h-48 object-cover"
                        />

                        <p className="p-3">
                            {photo.title}
                        </p>

                    </div>

                ))}

            </div>

        </main>
    );
}
