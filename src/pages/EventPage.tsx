'use client'

import { useEffect } from "react";
import { motion, useAnimation, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";
import Navbar from "@/components/NavBar";
import EventPageHero from "@/components/event-components/EventPageHero";
import EventPageAbout from "@/components/event-components/EventPageAbout";
import EventPageCards from "@/components/event-components/EventPageCards";
import EventPageTimeline from "@/components/event-components/EventPageTimeline";
import EventPageRegister from "@/components/event-components/EventPageRegister";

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

export default function EventPage() {
    return (
        <div className="scroll-smooth">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Navbar />
            </motion.div>

            <AnimatedSection>
                <EventPageHero />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
                <EventPageAbout />
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
                <EventPageCards />
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
                <EventPageTimeline />
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
                <EventPageRegister />
            </AnimatedSection>
        </div>
    );
}