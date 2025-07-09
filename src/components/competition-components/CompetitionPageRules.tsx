'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion, useInView } from 'framer-motion';

function CompetitionPageRules() {
    const [expandedRule, setExpandedRule] = useState<number | null>(null);
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

    const rules = [
        {
            title: "Competition Category",
            short: "New Creations Inspired by Indigenous Folk Songs",
            full: "This competition is organized under the category of \"New Creations Inspired by Indigenous Folk Songs.\""
        },
        {
            title: "Eligibility",
            short: "Open to all group types (boys/girls/mixed) from Grades 10-13",
            full: "This is a group singing competition. Unlike other competitions held across the country, this one introduces a slightly different environment by allowing participation without dividing groups as \"Boys\", \"Girls\", or \"Mixed\". That means: Boys' groups from boys' schools, Girls' groups from girls' schools, and Mixed groups formed by combining boys and girls from co-educational schools can all compete together. All participants should be students from Grades 10 to 13. Students who have failed their O/L exam and are therefore not yet eligible for A/Ls but have not left school, as well as those sitting for the A/Ls a second time while still enrolled, are also eligible to participate."
        },
        {
            title: "Folk Song Selection",
            short: "Focus on keli gee, däl gee, and keta ha bändi gee",
            full: "For this group item, students should select folk song types such as keli gee (play songs), däl gee and keta ha bändi gee (paddy field and agricultural songs)."
        },
        {
            title: "Original Compositions",
            short: "New creations based on traditional folk melodies",
            full: "The performances presented by the students must be new creations based on the melodic structures of the aforementioned folk song traditions."
        },
        {
            title: "Lyrics Guidelines",
            short: "School-appropriate content with no political or racial bias",
            full: "When composing lyrics for their performance, students must ensure that the content is appropriate for school-level audiences and does not promote or reference any racial, religious, caste-based, or narrow political ideologies."
        },
        {
            title: "Expressive Movements",
            short: "Allowed as long as they don't interfere with singing",
            full: "Students may incorporate suitable expressive movements into their performance, provided these do not interfere with the singing."
        },
        {
            title: "Group Choreography",
            short: "Permitted if it enhances without disrupting vocal delivery",
            full: "Similarly, appropriate group choreography may be added to enrich the performance as long as it does not disrupt the vocal delivery."
        },
        {
            title: "Instrument Restrictions",
            short: "No electronic instruments or pianos permitted",
            full: "Most importantly, the use of electronic musical instruments, substitute instruments, or the piano is not permitted."
        },
        {
            title: "Performance Duration",
            short: "3-5 minutes per group",
            full: "Each group will be given a minimum time limit of 3 minutes and a maximum of 5 minutes for their performance."
        },
        {
            title: "Group Size",
            short: "10-20 students (8-12 singers, 2-8 instrumentalists)",
            full: "Each participating school must present a group of at least 10 students and no more than 20 students. Out of these, a minimum of 8 and a maximum of 12 must be singers. Additionally, a minimum of 2 and a maximum of 8 students may be included for instrumental support."
        },
        {
            title: "Teacher Participation",
            short: "Teachers may assist as instrumentalists",
            full: "Teachers may assist the students by playing instruments as part of the instrumental ensemble."
        },
        {
            title: "External Teachers",
            short: "Require principal's confirmation letter",
            full: "If any instrumentalists are school teachers from outside the participating school, a confirmation letter signed by the principal of the school where the teacher is employed must be submitted to us, verifying that the person is indeed a school teacher."
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const cardRef = useRef(null);
    const isCardInView = useInView(cardRef, {
        once: true,
        amount: 0.2,
        margin: "-100px 0px -100px 0px"
    });

    return (
        <div className={"scroll-smooth p-2 sm:p-8"}>
        <section
            ref={sectionRef}
            className="py-16 px-6 md:px-20 bg-gradient-to-b from-green-50 to-white rounded-4xl "
        >
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-3xl font-bold text-center text-green-800 mb-4">Competition Rules</h2>
                <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
                    Please review all competition guidelines carefully before registration. The following rules govern participation and performance.
                </p>
            </motion.div>

            <motion.div
                className="max-w-3xl mx-auto space-y-4"
                variants={container}
                initial="hidden"
                animate={isInView ? "show" : "hidden"}
            >
                {rules.map((rule, i) => {
                    // Create individual refs for each card


                    return (
                        <motion.div
                            key={i}
                            ref={cardRef}
                            variants={item}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                            animate={isCardInView ?
                                { opacity: 1, x: 0 } :
                                { opacity: 0, x: i % 2 === 0 ? -20 : 20 }
                            }
                            transition={{
                                duration: 0.5,
                                delay: 0.1 * i,
                                ease: "easeOut"
                            }}
                        >
                            <Card
                                className={`shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer
                                        ${expandedRule === i ? 'border-green-500 ring-1 ring-green-300' : 'hover:border-green-200'}`}
                                onClick={() => setExpandedRule(expandedRule === i ? null : i)}
                            >
                                <CardHeader className="py-4 px-6 bg-gradient-to-r from-green-50 to-white">
                                    <CardTitle className="flex justify-between items-center">
                                        <span className="text-green-800 font-medium">
                                            <span className="font-bold">{i + 1}.</span> {rule.title}
                                        </span>
                                        <motion.span
                                            className="text-green-600 text-lg"
                                            animate={{ rotate: expandedRule === i ? 180 : 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {expandedRule === i ? '−' : '+'}
                                        </motion.span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className={`px-6 overflow-hidden transition-all duration-300`}>
                                    <motion.div
                                        initial={false}
                                        animate={{ height: expandedRule === i ? 'auto' : '40px' }}
                                        className="overflow-hidden"
                                    >
                                        <p className="text-gray-700 mb-2">
                                            <span className="font-semibold">
                                                {rule.short}
                                            </span>
                                        </p>
                                        {expandedRule === i && (
                                            <motion.p
                                                className="text-gray-600 mt-3 pt-3 border-t border-gray-200"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.1 }}
                                            >
                                                {rule.full}
                                            </motion.p>
                                        )}
                                    </motion.div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </motion.div>

            <motion.div
                className="mt-12 text-center"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
            >
                <p className="text-gray-500 text-sm italic">
                    For any clarifications regarding these rules, please contact the competition coordinator.
                </p>
            </motion.div>
        </section>
        </div>
    );
}

export default CompetitionPageRules;