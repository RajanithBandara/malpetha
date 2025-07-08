"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button"
import clsx from "clsx"

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const [hideOnScroll, setHideOnScroll] = useState(false)

    useEffect(() => {
        let lastScrollY = window.scrollY

        const handleScroll = () => {
            const currentScrollY = window.scrollY
            setHideOnScroll(currentScrollY > lastScrollY && currentScrollY > 100)
            lastScrollY = currentScrollY
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { name: "Home", href: "/home" },
        { name: "Event", href: "/event" },
        { name: "Competition", href: "/competition" },
        { name: "Visual Gallery", href: "/visualgallery" },
    ]

    return (
        <nav
            className={clsx(
                "w-full bg-white shadow-md px-6 py-6 sticky top-0 z-50 transition-transform duration-300",
                hideOnScroll ? "-translate-y-full" : "translate-y-0"
            )}
        >
            <div className="flex justify-between items-center max-w-7xl mx-auto">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-green-600 flex items-center">
                    <Image
                        src="/malpetha-logo.png"
                        alt="Malpetha Logo"
                        width={200}
                        height={200}
                        className="mr-3"
                    />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-8">
                    {navLinks.map(link => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium py-2"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <InteractiveHoverButton className="shadow-md" onClick={
                        () => {
                            window.location.href = "/register"
                        }
                    }>Register</InteractiveHoverButton>
                </div>

                {/* Mobile Menu Button */}
                <Button variant="ghost" className="md:hidden p-2" onClick={() => setOpen(!open)}>
                    {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </Button>
            </div>

            {/* Mobile Dropdown */}
            {open && (
                <div className="md:hidden flex flex-col gap-4 mt-6 px-4 pb-4">
                    {navLinks.map(link => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium py-2"
                            onClick={() => setOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="w-full flex justify-center">
                        <div className="w-1/2">
                            <Button variant="default" className="w-full rounded-4xl shadow-md" onClick={() => {
                                window.location.href = "/register"
                            }}>
                                Register
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
