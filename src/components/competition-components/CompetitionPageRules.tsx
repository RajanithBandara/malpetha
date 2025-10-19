'use client';

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/carddefault";
import {Separator} from "@/components/ui/separator";
import {motion} from "framer-motion";

function CompetitionPageRules() {
    const containerVariants = {
        hidden: {opacity: 0},
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: {opacity: 0, y: 20},
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <section className="py-16 px-6 md:px-10 bg-white font-poppins">
            <motion.div
                className="max-w-4xl mx-auto space-y-8"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.div variants={itemVariants} className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Rules & Regulations</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Please read all competition guidelines carefully before participating
                    </p>
                </motion.div>

                <Card className="border-2 border-gray-200 shadow-md">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold">Competition Guidelines</CardTitle>
                        <CardDescription>All participants must adhere to these rules</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <motion.ol variants={containerVariants} className="space-y-6 list-decimal ml-6">
                            {[
                                "This competition is a group singing contest. Unlike most other competitions in the country, the distinctive feature here is that teams are not divided as “boys,” “girls,” or “mixed.” Instead, groups may consist of male students from boys’ schools, female students from girls’ schools, or mixed groups of male and female students from co-educational schools, according to their preference, all competing together . All participants must be students of Ordinary Level or Advanced Level classes, born between 01 February 2007 and 31 January 2011. However, students who are sitting for the Advanced Level examination this year, or who are sitting for it for the second time, are not eligible to take part . Nevertheless, any student born within the specified time frame may participate, provided they have not left school. This includes students who are re-sitting the Ordinary Level examination, as well as those who have not yet entered Advanced Level classes.",
                                "For their group performance, students must select from the following categories of folk songs only: Keli Gee, Del Gee & Ketha Ha Bandi Gee",
                                "The item presented by the students must be a new creation based on melodies belonging to the above-mentioned folk song traditions. Out of the three categories of folk songs we approve, you are permitted to use a minimum of one category or a maximum of two categories for the relevant new creation.",
                                "In composing the lyrics for their creation, students must ensure that the content does not promote or convey ideas related to ethnicity, religion, caste differences, or narrow political opinions. The lyrics must be appropriate for school students.",
                                "Students may incorporate expressive movements, provided they do not interfere with the singing.",
                                "They may also use appropriate group singing techniques to add variety, provided these do not harm the quality of the singing.",
                                "Most importantly, the use of electronic musical instruments, substitute instruments, or the piano will not be permitted.",
                                "The minimum time allocated for each group is 3 minutes, and the maximum is 5 minutes.",
                                "Specially designed costumes created solely for the competition will not be permitted. All students must participate in their official school uniforms.",
                                "Each participating school must present a group consisting of at least 10 students and no more than 20 students. Of these, a minimum of 8 and a maximum of 12 students may participate in singing, while an additional minimum of 2 and maximum of 8 students may participate in instrumental performance.",
                                "A maximum of three teachers may be included in the instrumental ensemble accompanying the students. (Teacher participation in the ensemble is not mandatory.)",
                                "Teachers in the instrumental ensemble may be from the same school or from another school. However, if a teacher from another school is to participate, a letter confirming that he or she is employed at that school must be submitted to us, the Organizing Committee, on the day of the event, through the principal of the respective school.",
                                "In addition, for all students and teachers participating in the competition, a letter from the school confirming that they are indeed students or teachers of that school must be submitted to the Organizing Committee on the day of the event.",
                            ].map((rule, index) => (
                                <motion.li key={index} variants={itemVariants}
                                           className="text-gray-800 leading-relaxed">
                                    {rule}
                                    {index < 11 && <Separator className="mt-6"/>}
                                </motion.li>
                            ))}
                        </motion.ol>
                    </CardContent>
                    <CardHeader>
                        <CardTitle className="text-xl font-bold">Regarding the Use of Students from Other Schools                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <motion.ol variants={containerVariants} className="space-y-6 list-decimal ml-6">
                            {[
                                "Due to the fact that some school teams are unable to complete the required number of performers, we have decided to allow students from schools other than their own to be included in the band as a solution.",
                                "When including such outside students, a letter stating the reason for utilizing a student from another school must be handed over to us, the organizing committee, on the same day. That letter must also be certified as true by the Principal of your school. (If you are including more than one student from outside, a single letter covering all the reasons is sufficient.)",
                                "A maximum of three (3) students from other schools may be included in this manner. (Boys’ school teams must include male students, girls’ school teams must include female students, and mixed school teams may choose as they prefer.)",
                                "Additionally, for each outside student you include in your team, you must also hand over a letter on the same day confirming that he or she is a student of the relevant school, certified by the Principal of that school.",
                                "Such students from other schools may only be included for playing in the band. They must participate wearing the official uniform of their own school.",
                                "Students must have their date of birth between 2007-02-01 and 2011-01-31.",
                            ].map((rule, index) => (
                                <motion.li key={index} variants={itemVariants}
                                           className="text-gray-800 leading-relaxed">
                                    {rule}
                                    {index < 11 && <Separator className="mt-6"/>}
                                </motion.li>
                            ))}
                        </motion.ol>
                    </CardContent>
                </Card>

                <motion.div variants={itemVariants} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <p className="text-gray-700 italic text-center">
                        &ldquo;All decisions made by the judging panel are final and binding.&rdquo;
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default CompetitionPageRules;