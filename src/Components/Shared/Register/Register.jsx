import React, { useState } from "react";
import { useNavigate } from "react-router";
import { FaGoogle } from "react-icons/fa";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useAuth from "../../../hooks/useAuth";

// Zod schema
const registerSchema = z
    .object({
        name: z.string().min(2, "Name is required"),
        email: z.string().email("Invalid email"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string().min(6, "Confirm password is required"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

const Register = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { createUser, googleSignIn } = useAuth();
    const navigate = useNavigate();

    const {
        register: formRegister,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            // Firebase registration
            const userCredential = await createUser(data.email, data.password);
            const firebaseUser = userCredential.user;

            // Prepare JSON for backend (no FormData)
            const newUser = {
                name: data.name,
                email: data.email,
                password: data.password,
                role: "user",
            };

            await axios.post(
                "https://e-commerce-platform-server-brown.vercel.app/users",
                newUser,
                { headers: { "Content-Type": "application/json" } }
            );

            toast.success("Account created successfully!");
            navigate("/"); // registration successful
        } catch (err) {
            console.error("Registration error:", err);
            toast.error(err.response?.data?.error || "Registration failed");
        } finally {
            setIsLoading(false);
        }
    };

    // Google Sign-In
    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        try {
            const userCredential = await googleSignIn();
            const firebaseUser = userCredential.user;

            const newUser = {
                name: firebaseUser.displayName || "No Name",
                email: firebaseUser.email,
                role: "user",
            };

            await axios.post(
                "https://e-commerce-platform-server-brown.vercel.app/users",
                newUser,
                { headers: { "Content-Type": "application/json" } }
            );

            toast.success("Signed in with Google!");
            navigate("/");
        } catch (err) {
            console.error("Google Sign-In error:", err);
            toast.error(err.response?.data?.error || "Google Sign In failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-white px-4">
            <Toaster position="top-center" />
            <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8 space-y-6">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>
                    <p className="text-gray-500 mt-2">Join us and start your shopping journey</p>
                </div>

                <button
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded-lg font-medium hover:bg-red-600 transition disabled:opacity-70"
                >
                    <FaGoogle className="h-5 w-5" /> Sign up with Google
                </button>

                <div className="text-center text-gray-400 my-2">or</div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                        <input
                            type="text"
                            {...formRegister("name")}
                            placeholder="Enter your full name"
                            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            {...formRegister("email")}
                            placeholder="Enter your email"
                            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            {...formRegister("password")}
                            placeholder="Create a password"
                            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                        <input
                            type="password"
                            {...formRegister("confirmPassword")}
                            placeholder="Confirm your password"
                            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-70"
                    >
                        {isLoading ? "Creating account..." : "Create Account"}
                    </button>
                </form>

                <p className="text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <a href="/login" className="text-blue-600 font-medium hover:underline">
                        Sign in
                    </a>
                </p>
            </div>
        </div>
    );
};

export default Register;
