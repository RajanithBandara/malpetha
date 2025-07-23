"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button"
import { motion, AnimatePresence } from "framer-motion"
import clsx from "clsx"

const Navbar = () => {
    const [open, setOpen] = useState(false)
    const [hideOnScroll, setHideOnScroll] = useState(false)
    const [mounted, setMounted] = useState(false)
    const [activeLink, setActiveLink] = useState("")

    useEffect(() => {
        setMounted(true)
        let lastScrollY = window.scrollY

        const handleScroll = () => {
            const currentScrollY = window.scrollY
            setHideOnScroll(currentScrollY > lastScrollY && currentScrollY > 100)
            lastScrollY = currentScrollY
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    // Set active link based on current pathname
    useEffect(() => {
        if (typeof window !== "undefined") {
            setActiveLink(window.location.pathname)
        }
    }, [])

    const navLinks = [
        { name: "Home", href: "/home" },
        { name: "Event", href: "/event" },
        { name: "Competition", href: "/competition" },
        { name: "Visual Gallery", href: "/visualgallery" },
    ]

    const navbarVariants = {
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0.8 }
    }
    const mobileItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: { opacity: 1, x: 0 }
    }

    return (
        <motion.nav
            variants={navbarVariants}
            animate={hideOnScroll ? "hidden" : "visible"}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={clsx(
                "w-full bg-white/90 backdrop-blur-lg border-b border-gray-100 px-6 py-4 sticky top-0 z-50 font-poppins",
                !mounted && "opacity-0",
                mounted && "opacity-100 transition-opacity duration-300"
            )}
            style={{ height: "90px" }}
        >
            <div className="flex justify-between items-center h-full max-w-7xl mx-auto">
                {/* Logo */}
                <Link href="/" className="flex items-center group">
                    <motion.div
                        className="relative h-14 w-[200px]"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <Image
                            src="/malpetha-logo.png"
                            alt="Malpetha Logo"
                            fill
                            className="object-contain transition-opacity group-hover:opacity-90"
                            priority
                        />
                    </motion.div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex gap-2 items-center bg-gray-50/50 rounded-full px-4 py-2">
                    {navLinks.map(link => {
                        const isActive = activeLink === link.href
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="relative px-4 py-2 transition-all duration-300"
                                onClick={() => setActiveLink(link.href)}
                            >
                                <span className={clsx(
                                    "relative z-10 font-medium transition-colors duration-300",
                                    isActive
                                        ? "text-white"
                                        : "text-gray-700 hover:text-green-600"
                                )}>
                                    {link.name}
                                </span>
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 rounded-full shadow-lg"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                            </Link>
                        )
                    })}
                </div>

                {/* Register Button Desktop */}
                <div className="hidden md:block">
                    <InteractiveHoverButton
                        className={"shadow-lg bg-gray[400]"}
                        onClick={() => {
                            window.location.href = "/register"
                        }}
                    >
                        Register Now
                    </InteractiveHoverButton>
                </div>

                {/* Mobile Menu Button */}
                <motion.div className="md:hidden">
                    <Button
                        variant="ghost"
                        className="p-2 hover:bg-gray-100 rounded-full"
                        onClick={() => setOpen(!open)}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={open ? "close" : "open"}
                                initial={{ rotate: 0, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </motion.div>
                        </AnimatePresence>
                    </Button>
                </motion.div>
            </div>

            {/* Mobile Dropdown */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="md:hidden absolute left-0 right-0 top-full bg-white/95 backdrop-blur-lg border-b border-gray-100 shadow-xl"
                    >
                        <div className="flex flex-col gap-1 p-4 max-w-7xl mx-auto">
                            {navLinks.map((link) => {
                                const isActive = activeLink === link.href
                                return (
                                    <motion.div
                                        key={link.name}
                                        variants={mobileItemVariants}
                                    >
                                        <Link
                                            href={link.href}
                                            className={clsx(
                                                "block px-4 py-3 rounded-xl font-medium transition-all duration-300",
                                                isActive
                                                    ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                                                    : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
                                            )}
                                            onClick={() => {
                                                setOpen(false)
                                                setActiveLink(link.href)
                                            }}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                )
                            })}

                            <motion.div
                                variants={mobileItemVariants}
                                className="pt-4 border-t border-gray-100 mt-2"
                            >
                                <Button
                                    variant="default"
                                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 py-3 rounded-xl font-medium"
                                    onClick={() => {
                                        setOpen(false)
                                        window.location.href = "/register"
                                    }}
                                >
                                    Register Now
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}

export default Navbar