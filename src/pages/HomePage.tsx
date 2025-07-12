'use client';

import { motion, useAnimation, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, ReactNode } from "react";
import Navbar from "@/components/NavBar";
import HomeCarousel from "@/components/home-components/HomeCarousel";
import HomeEventDescription from "@/components/home-components/HomeEventDescription";
import HomeCompetitionDesc from "@/components/home-components/HomeCompetitionDesc";
import { useLoading } from "@/context/LoadingContext";

// Animation variants for sections
const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    }
};

// Animated section component that triggers animations when in view
function AnimatedSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
    const controls = useAnimation();
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <motion.div
            ref={ref}
            variants={sectionVariants}
            initial="hidden"
            animate={controls}
            transition={{ delay }}
        >
            {children}
        </motion.div>
    );
}

function HomePage() {
    const { setIsLoading } = useLoading();

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false); // 👈 tell loader it's done
        }, 500); // optional: wait for animations or fetches
    }, [setIsLoading]);

    return(
        <>
            <div className="scroll-smooth">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Navbar/>
                </motion.div>

                <AnimatedSection>
                    <HomeCarousel/>
                </AnimatedSection>

                <AnimatedSection delay={0.2}>
                    <HomeEventDescription/>
                </AnimatedSection>

                <AnimatedSection delay={0.3}>
                    <HomeCompetitionDesc/>
                </AnimatedSection>
            </div>
        </>
    );
}

export default HomePage;