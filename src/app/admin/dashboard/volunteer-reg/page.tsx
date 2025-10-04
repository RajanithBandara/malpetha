'use client';

import { useState } from "react";
import { Eye, EyeOff, User, UserCircle, Lock, ArrowRight } from "lucide-react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/app/firebase";

function VolunteerReg() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [focusedField, setFocusedField] = useState("");
    const [success, setSuccess] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            if (!auth || !db) throw new Error("Firebase is not initialized");

            // Create user with Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Store user data in Firestore with role "volunteer"
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                username: username,
                email: email,
                role: "volunteer",
                createdAt: new Date().toISOString(),
                uid: user.uid
            });

            setSuccess(true);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message || "Registration failed");
            } else {
                setError("An unknown error occurred");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid = name && username && email && password;

    if (success) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg text-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h2>
                    <p className="text-gray-600 mb-6">Thank you for registering as a volunteer.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                        <UserCircle className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Volunteer Registration</h1>
                    <p className="text-gray-500 text-sm">Create your volunteer account</p>
                </div>

                {/* Form */}
                <form onSubmit={handleRegister} className="space-y-4">
                    {/* Name */}
                    <div className="relative">
                        <div className={`relative bg-white rounded-xl border-2 transition-all duration-200 ${
                            focusedField === 'name'
                                ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                                : 'border-gray-200 hover:border-gray-300'
                        }`}>
                            <div className="flex items-center p-4">
                                <UserCircle className={`w-5 h-5 mr-3 transition-colors ${
                                    focusedField === 'name' ? 'text-blue-500' : 'text-gray-400'
                                }`} />
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    onFocus={() => setFocusedField('name')}
                                    onBlur={() => setFocusedField('')}
                                    className="flex-1 outline-none text-gray-900 placeholder-gray-500 bg-transparent"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Username */}
                    <div className="relative">
                        <div className={`relative bg-white rounded-xl border-2 transition-all duration-200 ${
                            focusedField === 'username'
                                ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                                : 'border-gray-200 hover:border-gray-300'
                        }`}>
                            <div className="flex items-center p-4">
                                <User className={`w-5 h-5 mr-3 transition-colors ${
                                    focusedField === 'username' ? 'text-blue-500' : 'text-gray-400'
                                }`} />
                                <input
                                    type="text"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    onFocus={() => setFocusedField('username')}
                                    onBlur={() => setFocusedField('')}
                                    className="flex-1 outline-none text-gray-900 placeholder-gray-500 bg-transparent"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="relative">
                        <div className={`relative bg-white rounded-xl border-2 transition-all duration-200 ${
                            focusedField === 'email'
                                ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                                : 'border-gray-200 hover:border-gray-300'
                        }`}>
                            <div className="flex items-center p-4">
                                <svg className={`w-5 h-5 mr-3 transition-colors ${
                                    focusedField === 'email' ? 'text-blue-500' : 'text-gray-400'
                                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                </svg>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onFocus={() => setFocusedField('email')}
                                    onBlur={() => setFocusedField('')}
                                    className="flex-1 outline-none text-gray-900 placeholder-gray-500 bg-transparent"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Password */}
                    <div className="relative">
                        <div className={`relative bg-white rounded-xl border-2 transition-all duration-200 ${
                            focusedField === 'password'
                                ? 'border-blue-500 shadow-lg shadow-blue-500/10'
                                : 'border-gray-200 hover:border-gray-300'
                        }`}>
                            <div className="flex items-center p-4">
                                <Lock className={`w-5 h-5 mr-3 transition-colors ${
                                    focusedField === 'password' ? 'text-blue-500' : 'text-gray-400'
                                }`} />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    onFocus={() => setFocusedField('password')}
                                    onBlur={() => setFocusedField('')}
                                    className="flex-1 outline-none text-gray-900 placeholder-gray-500 bg-transparent"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="ml-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-3 animate-in slide-in-from-top-2 duration-300">
                            <p className="text-red-600 text-sm text-center">{error}</p>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={!isFormValid || isLoading}
                        className={`w-full relative overflow-hidden rounded-xl font-semibold text-white transition-all duration-300 ${
                            isFormValid && !isLoading
                                ? 'bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]'
                                : 'bg-gray-300 cursor-not-allowed'
                        } h-14 flex items-center justify-center`}
                    >
                        {isLoading ? (
                            <div className="flex items-center space-x-2">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                <span>Registering...</span>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <span>Register</span>
                                <ArrowRight className="w-5 h-5" />
                            </div>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default VolunteerReg;
