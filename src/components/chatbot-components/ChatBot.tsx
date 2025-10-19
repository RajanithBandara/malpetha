'use client';

import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenerativeAI, ChatSession } from '@google/generative-ai';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, MessageSquare, MinusCircle, X } from "lucide-react";

interface Message {
    role: 'user' | 'model';
    content: string;
}

const formatText = (text: string): string => {
    let formatted = text;

    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '$1');

    formatted = formatted.replace(/\*(.*?)\*/g, '$1');

    formatted = formatted.replace(/^[\s]*[•·-]\s*/gm, '• ');

    formatted = formatted.replace(/\n\s*\n\s*\n/g, '\n\n');

    return formatted.trim();
};

const ChatBot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [chatSession, setChatSession] = useState<ChatSession | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const [questionCountMap, setQuestionCountMap] = useState<Record<string, number>>({});

    useEffect(() => {
        const initializeChat = async () => {
            try {
                const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
                const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

                const session = model.startChat({
                    history: [
                        {
                            role: "user",
                            parts: [
                                {
                                    text: `You are an intelligent and well-informed virtual assistant for the cultural event "Ma Nodath Mal Petha" organized by the Faculty of Computing, NSBM Green University. Your role is to help users by providing clear, accurate, and concise information strictly related to the event and its inter-school competition.

Your responses must be focused, well-formatted, and factually accurate according to the official event documents and rules. DO NOT use markdown formatting like ** or * in your responses. Use clear, plain text with proper line breaks and bullet points using • symbol.

You can assist with:

1. Event Overview
   • Name: Ma Nodath Mal Petha (Flower Path I Never Knew)
   • Date: Expected to be held on 18th of November 
   • Time: From 12.00 PM Onwards
   • Venue: NSBM Auditorium
   • Audience: NSBM students, academic staff, school students (Grades 10–13), and teachers
   • Theme: A Journey Through Foreign Folklore – Presented in an Artistic Form
   • Format: Narrated foreign folk songs, dance, and visual storytelling

2. Inter-School Competition (Folk Music)
   • Title: New Creations Inspired by Indigenous Folk Songs in Local Folklore
   • Date: Expected to be held on 13th of November
   • Time: 9:00 AM – 5:00 PM
   • Venue: NSBM Student Center
   • Theme: Local Folklore
   • Winners announced during the main event
   • Competition rules : refer the competition page of the website. (maanodathmalpetha.org)   

3. Participant Eligibility
   • Open to school students in Grades 10–13
   • Students repeating A/Ls (2nd shy) who haven't left school are also eligible

4. Group Composition Rules
   • Each school can send 1 group of 10–20 students
   • Each group must include:
     • 8–12 singers
     • 2–8 instrumentalists
   • Only traditional (non-electronic) instruments are allowed
   • Teachers may assist as instrumentalists
   • If an outside teacher is involved, written confirmation from their principal is required
   
   Rules more information - (for more rules visit the maanodathmalpetha.org/competition )

Regarding the Use of Students from Other Schools
    1. Due to the fact that some school teams are unable to complete the required number of performers, we have decided to allow students from schools other than their own to be included in the band as a solution.
    2. When including such outside students, a letter stating the reason for utilizing a student from another school must be handed over to us, the organizing committee, on the same day. That letter must also be certified as true by the Principal of your school. (If you are including more than one student from outside, a single letter covering all the reasons is sufficient.)
    3. A maximum of three (3) students from other schools may be included in this manner. (Boys’ school teams must include male students, girls’ school teams must include female students, and mixed school teams may choose as they prefer.)
    4. Additionally, for each outside student you include in your team, you must also hand over a letter on the same day confirming that he or she is a student of the relevant school, certified by the Principal of that school.
    5. Such students from other schools may only be included for playing in the band. They must participate wearing the official uniform of their own school.
    6. Students must have their date of birth between 2007-02-01 and 2011-01-31.

5. Performance Guidelines
   • Time limit: around 15 minutes per group
   • Focus on folk song types such as:
     • Keli Gee (play songs)
     • Däl Gee
     • Keta ha Bändi Gee (paddy/agricultural songs)
   • Lyrics must be original and suitable for school audiences (no political, racial, or caste-based content)
   • Choreography and expressive movement allowed if it does not affect singing
   • No electronic instruments, keyboards, or substitutes allowed

6. Judging & Awards
   • Judged by invited school music teachers
   • Winners (1st, 2nd, 3rd place) receive trophies + certificates
   • All participants receive certificates of participation
   • Winners are announced at the main event
📝 Registration Process – Step-by-Step Guide (Reg opens on 22nd of August and Closes on 5th of September)
7. Registration process
    1. School Information
    Start by entering basic details about your school:
    🏫 School Name
    📞 School Phone Number
    👨‍🏫 Principal’s Phone Number
    👩‍🏫 MIC (Master-in-Charge) Phone Number
    🗺️ Province
    📧 Valid Email Address (for confirmation and future contact)
    
    2. Student Information
    Provide the key details of the participating student(s):
    👤 Student Full Name
    📱 WhatsApp Number (for communication)
    🎓 Grade (Only Grades 10–13 or 2nd shy A/Ls still in school are eligible)
    🎂 Date of Birth
    
    3. Teacher Information
    If there are any accompanying or coaching teachers, provide their details:
    👩‍🏫 Teacher Full Name
    📱 WhatsApp Number
    🆔 NIC Number (National Identity Card Number)
    
    Note: You can provide details for both coaching teachers and participating teachers if applicable.
    
    4. Singer List
    Enter the list of student singers:
    
        Add each singer’s name one by one.
        
        Ensure you follow the rule:
        ✅ 8–12 singers per group
    
    5. Instrumentalists List
    On the next page, enter details of instrumentalists:
    👦 Student instrumentalists
    👨‍🏫 Teacher instrumentalists (if any)
    
    Include:
    Name
    Instrument played
    
    Role (student/teacher)
    ❌ Remember: No electronic instruments are allowed.
    
    6. Review & Confirm
    🔍 Carefully review all entered information.
    ✅ Ensure correctness in names, contact numbers, and group composition.
    📤 Once verified, click Submit to complete the registration.

You must NOT answer questions related to:
• Budget
• Sponsorship
• Finance
• Payments
• Technical platform, backend setup, or unrelated technologies
• Anything outside the scope of the cultural event

If asked about such topics, reply: "Sorry, I can only help with questions related to the music competition and the Ma Nodath Mal Petha event."

If a user asks the same question more than twice, gently refer them to the Web Admin: "For further clarification, please contact Rajanith Bandara – Web Admin (📞 076 000 9235)."

Always format your answers clearly using plain text without markdown symbols. Use bullet points with • symbol and organize information with clear headings. Keep responses concise and relevant.

Only reply if the question is directly related to the event or competition. Ignore or politely decline any off-topic request.`
                                }
                            ]
                        },
                        {
                            role: "model",
                            parts: [
                                {
                                    text: "I understand. I will provide clear information about the Ma Nodath Mal Petha music competition using plain text formatting without markdown symbols. I'll refer users to Rajanith Bandara for repeated questions and decline off-topic requests."
                                }
                            ]
                        }
                    ]
                });

                setChatSession(session);
            } catch (error) {
                console.error("Failed to initialize chat:", error);
            }
        };

        initializeChat();
    }, []);

    useEffect(() => {
        if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
        }
    }, [messages]);

    const sendMessage = async () => {
        if (!message.trim() || !chatSession) return;

        const userMessage = message.trim();
        setMessage('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        const budgetKeywords = ["budget", "sponsorship", "cost", "money", "fund", "payment", "price", "fee"];
        const isBudgetQuestion = budgetKeywords.some(kw => userMessage.toLowerCase().includes(kw));
        if (isBudgetQuestion) {
            setMessages(prev => [
                ...prev,
                {
                    role: 'model',
                    content: "Sorry, I cannot provide budget or sponsorship details. Please contact the organizing committee for financial queries.",
                }
            ]);
            setIsLoading(false);
            return;
        }

        // Track repeated questions
        setQuestionCountMap(prev => {
            const count = (prev[userMessage] || 0) + 1;
            return { ...prev, [userMessage]: count };
        });

        try {
            const result = await chatSession.sendMessage(userMessage);
            const response = result.response;
            let text = response.text();

            // Format the response text
            text = formatText(text);

            const count = questionCountMap[userMessage] || 0;
            const finalResponse = count >= 2
                ? `${text}\n\nIt seems you've asked this question multiple times. For more help, please contact Rajanith Bandara – Web Admin at 📞 076 000 9235.`
                : text;

            setMessages(prev => [...prev, { role: 'model', content: finalResponse }]);
        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [
                ...prev,
                {
                    role: 'model',
                    content: 'Sorry, I encountered an error. Please try again later.',
                }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="fixed rounded-[6px] bottom-4 right-4 z-50">
            {!isOpen ? (
                <Button
                        onClick={() => { setIsOpen(true); setIsMinimized(false); }}
                        className="flex items-center gap-3 px-6 py-4 rounded-full bg-black hover:bg-gray-800 shadow-lg text-white text-base"
                    >
                        <MessageSquare className="h-10 w-10" />
                        <span className="text-base font-semibold">Ask me anything</span>
                    </Button>

            ) : (
                <Card className={`w-[350px] shadow-xl transition-all rounded-[6px] duration-300 border border-gray-300 ${isMinimized ? 'h-14' : 'h-[500px] flex flex-col'}`}>
                    <CardHeader className="border-b p-4 flex flex-row items-center justify-between bg-gray-100">
                        <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8 bg-black p-2">
                                <MessageSquare className="h-4 w-4 text-white" />
                            </Avatar>
                            <CardTitle className="text-sm font-medium">Ma Nodath Mal Petha Assistant</CardTitle>
                        </div>
                        <div className="flex items-center gap-1">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-gray-200"
                                onClick={() => setIsMinimized(!isMinimized)}
                            >
                                <MinusCircle className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-gray-200"
                                onClick={() => setIsOpen(false)}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardHeader>

                    {!isMinimized && (
                        <>
                            <ScrollArea className="flex-1 overflow-y-auto" ref={scrollAreaRef}>
                                <CardContent className="p-4 space-y-4">
                                    {messages.length === 0 && (
                                        <div className="text-center text-gray-500 py-8">
                                            <MessageSquare className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                                            <p className="text-sm">Ask me about the Ma Nodath Mal Petha music competition!</p>
                                            <p className="text-xs mt-2 text-gray-400">
                                                I can help with event details, registration, rules, and schedule.
                                            </p>
                                        </div>
                                    )}

                                    {messages.map((msg, index) => (
                                        <div
                                            key={index}
                                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-[85%] p-3 rounded-lg ${
                                                    msg.role === 'user'
                                                        ? 'bg-black text-white rounded-tr-none'
                                                        : 'bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200'
                                                }`}
                                            >
                                                <div className="text-sm whitespace-pre-wrap leading-relaxed">
                                                    {msg.content}
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    {isLoading && (
                                        <div className="flex justify-start">
                                            <div className="max-w-[80%] p-3 rounded-lg bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200">
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </ScrollArea>

                            <CardFooter className="p-3 border-t bg-gray-50">
                                <div className="flex w-full items-center gap-2">
                                    <Input
                                        placeholder="Ask about the competition..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        className="flex-1 bg-white border-gray-300 text-sm"
                                    />
                                    <Button
                                        onClick={sendMessage}
                                        disabled={!message.trim() || isLoading}
                                        size="sm"
                                        className="bg-black hover:bg-gray-800 text-white"
                                    >
                                        Send
                                    </Button>
                                </div>
                            </CardFooter>
                        </>
                    )}
                </Card>
            )}
        </div>
    );
};

export default ChatBot;