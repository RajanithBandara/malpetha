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
                staggerChildren: 0.08,
                delayChildren: 0.1
            }
        }
    };
    return (
        <section className="py-20 px-6 md:px-12 bg-gradient-to-b from-white to-gray-50">
            <motion.div
                className="max-w-4xl mx-auto space-y-10"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={containerVariants}
            >
                <motion.div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-5 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">Rules & Regulations</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Please read all competition guidelines carefully before participating
                    </p>
                </motion.div>

                <Card className="border-0 rounded-2xl shadow-lg overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
                        <CardTitle className="text-2xl md:text-3xl font-bold">Competition Guidelines</CardTitle>
                        <CardDescription className="text-base">All participants must adhere to these rules</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6 p-8">
                        <motion.ol variants={containerVariants} className="space-y-8 list-decimal ml-6">
                            {[
                                "This competition will be a group singing competition. Unlike most other competitions held in the country, here we allow participation without dividing groups strictly as \"boys,\" \"girls,\" or \"mixed.\" Accordingly, groups from boys' schools, groups from girls' schools, as well as mixed groups formed from mixed schools may all compete together. All participants must be students from Grades 10 to 13. Students who have failed the G.C.E. Ordinary Level examination and are therefore not yet eligible to enter the Advanced Level classes, but who have not left school, as well as students who are sitting the Advanced Level examination for the second time but have not left school, are eligible to participate. (Additionally, students who have recently received their G.C.E. O/L results but have not yet entered the A/L class are also eligible.)",
                                "For their group performance, students must select from the following categories of folk songs only: <strong>Keli Gee</strong>, <strong>Del Gee</strong> & <strong>Ketha Ha Bandi Gee</strong>",
                                "The item presented by the students must be a new creation based on melodies belonging to the above-mentioned folk song traditions.",
                                "In composing the lyrics for their creation, students must ensure that the content does not promote or convey ideas related to ethnicity, religion, caste differences, or narrow political opinions. The lyrics must be appropriate for school students.",
                                "Students may incorporate expressive movements, provided they do not interfere with the singing.",
                                "They may also use appropriate group singing techniques to add variety, provided these do not harm the quality of the singing.",
                                "Most importantly, the use of electronic musical instruments, substitute instruments, or the piano will not be permitted.",
                                "The minimum time allocated for each group is <strong>3 minutes</strong>, and the maximum is <strong>5 minutes</strong>.",
                                "Each participating school must present a group consisting of at least <strong>10 students</strong> and no more than <strong>20 students</strong>. Of these, a minimum of 8 and a maximum of 12 students may participate in singing, while an additional minimum of 2 and maximum of 8 students may participate in instrumental performance.",
                                "A maximum of three teachers may be included in the instrumental ensemble accompanying the students. (Teacher participation in the ensemble is not mandatory.)",
                                "Teachers in the instrumental ensemble may be from the same school or from another school. However, if a teacher from another school is to participate, a letter confirming that he or she is employed at that school must be submitted to us, the Organizing Committee, on the day of the event, through the principal of the respective school.",
                                "In addition, for all students and teachers participating in the competition, a letter from the school confirming that they are indeed students or teachers of that school must be submitted to the Organizing Committee on the day of the event."
                            ].map((rule, index) => (
                                <motion.li key={index}
                                           className="text-gray-800 leading-relaxed text-base md:text-lg">
                                    <div dangerouslySetInnerHTML={{ __html: rule }} />
                                    {index < 11 && <Separator className="mt-8 bg-gray-200" />}
                                </motion.li>
                            ))}
                        </motion.ol>
                    </CardContent>
                </Card>

                <motion.div className="bg-gradient-to-r from-gray-100 to-gray-50 p-8 rounded-2xl border border-gray-200 shadow-sm">
                    <p className="text-gray-700 italic text-center text-lg font-medium">
                        &ldquo;All decisions made by the judging panel are final and binding.&rdquo;
                    </p>
                </motion.div>

                <motion.div
                    className="flex justify-center pt-6"
                >
                    <div className="text-sm text-gray-500 text-center">
                        <p>For any clarification regarding the rules, please contact the organizing committee.</p>
                        <p className="mt-1">Last updated: May 2023</p>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default CompetitionPageRules;