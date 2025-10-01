'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ArrowRight, UserCircle2 } from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/app/firebase";

export default function VolunteerLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [focusedField, setFocusedField] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            if (!auth) {
                setError("Firebase Auth is not initialized");
                return;
            }

            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            const token = await user.getIdToken();

            document.cookie = `volunteerToken=${token}; path=/; max-age=86400`;

            router.push("/vlog/attendence");
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message || "Login failed");
            } else {
                setError("An unknown error occurred");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const isFormValid = email && password;

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-teal-50 flex items-center justify-center p-4">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                        <UserCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Volunteer Portal</h1>
                    <p className="text-gray-500 text-sm">Sign in to your volunteer account</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="relative">
                        <div className={`relative bg-white rounded-xl border-2 transition-all duration-200 ${
                            focusedField === 'email'
                                ? 'border-green-500 shadow-lg shadow-green-500/10'
                                : 'border-gray-200 hover:border-gray-300'
                        }`}>
                            <div className="flex items-center p-4">
                                <Mail className={`w-5 h-5 mr-3 transition-colors ${
                                    focusedField === 'email' ? 'text-green-500' : 'text-gray-400'
                                }`} />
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

                    <div className="relative">
                        <div className={`relative bg-white rounded-xl border-2 transition-all duration-200 ${
                            focusedField === 'password'
                                ? 'border-green-500 shadow-lg shadow-green-500/10'
                                : 'border-gray-200 hover:border-gray-300'
                        }`}>
                            <div className="flex items-center p-4">
                                <Lock className={`w-5 h-5 mr-3 transition-colors ${
                                    focusedField === 'password' ? 'text-green-500' : 'text-gray-400'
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

                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-3 animate-in slide-in-from-top-2 duration-300">
                            <p className="text-red-600 text-sm text-center">{error}</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!isFormValid || isLoading}
                        className={`w-full relative overflow-hidden rounded-xl font-semibold text-white transition-all duration-300 ${
                            isFormValid && !isLoading
                                ? 'bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]'
                                : 'bg-gray-300 cursor-not-allowed'
                        } h-14 flex items-center justify-center`}
                    >
                        {isLoading ? (
                            <div className="flex items-center space-x-2">
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                <span>Signing in...</span>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <span>Sign In</span>
                                <ArrowRight className="w-5 h-5" />
                            </div>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
