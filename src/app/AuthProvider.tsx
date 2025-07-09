"use client"
import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext({ isLoggedIn: false })

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    useEffect(() => {
        // Check cookie or localStorage
        setIsLoggedIn(!!document.cookie.includes("token"))
    }, [])

    return (
        <AuthContext.Provider value={{ isLoggedIn }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
