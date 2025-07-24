"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function AICaseDetailsPage() {
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll(".process-card");
      const newVisibleCards = [];

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;

        if (isVisible) {
          newVisibleCards.push(index);
        }
      });

      setVisibleCards(newVisibleCards);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://d33609liqwio9r.cloudfront.net/2025-07-11T06:55:11.763Z-Portfolio-Main-Image..._imresizer.jpg"
            alt="AI Case Studies Background - Required: 1920x1080px"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Explore the impact of our AI Case Studies
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-gray-200 md:text-xl">
            Experience the impact of AI with our diverse range of AI projects.
            Our AI case studies highlight how we&#39;sve solved complex business
            challenges using cutting-edge technologies. Each showcases our
            commitment to delivering tailored AI-powered solutions that drive
            growth and efficiency. Discover the Tezeract difference in every
            success story.
          </p>
          <Button className="group rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:from-purple-700 hover:to-pink-700 hover:shadow-xl">
            Explore Case Studies
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </section>

      {/* Project Details Section */}
      <section className="bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <div className="sticky top-8 rounded-2xl bg-white p-8 shadow-lg">
                <div className="space-y-8">
                  <div>
                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                      Industry
                    </h3>
                    <p className="text-gray-600">Education, Ed-tech</p>
                  </div>
                  <div>
                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                      Project Duration
                    </h3>
                    <p className="text-gray-600">5 months</p>
                  </div>
                  <div>
                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                      Location
                    </h3>
                    <p className="text-gray-600">USA</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <div className="space-y-12">
                <div className="rounded-2xl bg-white p-8 shadow-lg md:p-12">
                  <h2 className="mb-8 text-3xl font-bold text-gray-900 md:text-4xl">
                    Project Overview
                  </h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-lg leading-relaxed text-gray-600">
                      StudylabAI is an AI-powered personalized learning platform
                      designed to deliver personalized learning experiences for
                      students of all skill levels. It uses an AI assistant to
                      tailor lessons, provide real-time feedback, and automate
                      assessments, helping educators save time and enhance
                      student engagement. The tool supports diverse learning
                      styles and adapts to individual progress for more
                      effective learning outcomes.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-8 shadow-lg md:p-12">
                  <div className="mb-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600">
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                        />
                      </svg>
                    </div>
                    <span className="text-lg font-medium text-gray-600">
                      Problem
                    </span>
                  </div>
                  <h3 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">
                    Providing Personalized Learning For Diverse Skill Levels And
                    Paths For Students Is A Key Challenge
                  </h3>
                  <div className="prose prose-lg max-w-none space-y-6">
                    <p className="text-lg leading-relaxed text-gray-600">
                      For tutors, schools, and universities, tailoring lessons
                      to each student takes a lot of time and effort. It
                      requires adapting content based on age, learning pace,
                      preferences, and academic level making the process
                      complicated and resource-heavy.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-600">
                      As the edtech market is very competitive, our client
                      wanted an AI personalized learning platform that would
                      stand out in the edtech market by offering unique features
                      to provide personalized learning with AI and a customized
                      learning experience.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-600">
                      To meet this need, we developed StudylabAI an intuitive,
                      easy-to-use AI education learning platform for students
                      that offers AI-based learning tailored for different skill
                      levels, subjects, and grades.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-600">
                      With adaptive learning AI implementation and an AI
                      teaching assistant, StudylabAI delivers personalized AI
                      feedback, streamlines assessment, and helps both students
                      and teachers achieve better results with less effort.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-8 shadow-lg md:p-12">
                  <div className="mb-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        />
                      </svg>
                    </div>
                    <span className="text-lg font-medium text-gray-600">
                      Solution
                    </span>
                  </div>
                  <h3 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">
                    A Conversational AI Assistant For Teaching And Learning That
                    Provides Data-Driven Personalized Learning And Assessment To
                    Students
                  </h3>
                  <div className="prose prose-lg max-w-none space-y-6">
                    <p className="text-lg leading-relaxed text-gray-600">
                      StudylabAI is an AI personalized learning platform
                      designed to transform the way students learn by offering a
                      customized learning experience powered by artificial
                      intelligence.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-600">
                      At the heart of StudylabAI is a conversational AI
                      assistant built on Large Language Models (LLMs) such as
                      GPT-4 and Claude, enabling natural, adaptive interactions
                      with students. This assistant guides learners through
                      subjects, concepts, and exercises while tailoring
                      instruction based on their learning style, grade level,
                      and performance.
                    </p>
                    <h4 className="mb-4 mt-8 text-xl font-semibold text-gray-800">
                      How It Works
                    </h4>
                    <p className="text-lg leading-relaxed text-gray-600">
                      The AI assistant starts by taking input from the student,
                      like the subject they want to study, specific topics, and
                      their current grade or skill level. For example, if a
                      student chooses 9th-grade trigonometry in math, the
                      AI-based learning system tailors the teaching experience
                      based on that input.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-600">
                      Using data-driven personalized learning and prompt
                      engineering, the system delivers the most relevant
                      explanations, contextual examples, and interactive
                      exercises. Students can also get instant AI tutoring and
                      feedback on assignments in a report form, helping them
                      learn faster and more effectively.
                    </p>
                    <h4 className="mb-4 mt-8 text-xl font-semibold text-gray-800">
                      Advanced AI-powered Features
                    </h4>
                    <p className="text-lg leading-relaxed text-gray-600">
                      StudylabAI integrates cutting-edge GenAI models like
                      Claude, GPT-3.5, and GPT-4, leveraging the power of LLMs
                      to create a highly responsive, engaging, and intelligent
                      learning environment.
                    </p>
                    <p className="text-lg leading-relaxed text-gray-600">
                      Through adaptive AI learning for the K-12 segment, the
                      platform adjusts its responses and content based on each
                      student&#39;s progress, learning pace, and interaction
                      history. This allows for continuous improvement and deeper
                      understanding over time.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-8 shadow-lg md:p-12">
                  <h2 className="mb-12 text-3xl font-bold text-blue-600 md:text-4xl">
                    The Results
                  </h2>
                  <div className="space-y-12">
                    <div>
                      <h3 className="mb-4 text-2xl font-bold text-gray-800">
                        80% Reduction In Manual Effort
                      </h3>
                      <p className="text-lg leading-relaxed text-gray-600">
                        StudylabAI automates lesson planning, assessment
                        creation, and feedback delivery, significantly reducing
                        the workload for tutors and teachers—freeing up to 80%
                        of the time they previously spent on repetitive academic
                        tasks.
                      </p>
                    </div>
                    <div>
                      <h3 className="mb-4 text-2xl font-bold text-gray-800">
                        Real-Time Feedback With Higher Accuracy
                      </h3>
                      <p className="text-lg leading-relaxed text-gray-600">
                        With the integration of GPT-powered AI and advanced
                        prompt engineering, StudylabAI achieves up to 85%
                        accuracy in student response analysis and
                        grading—providing instant feedback that accelerates
                        student understanding and retention.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-white p-8 shadow-lg md:p-12">
                  <div className="mb-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500">
                      <svg
                        className="h-6 w-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <span className="text-lg font-medium text-gray-600">
                      What tech stack do we use for AI teaching assistant?
                    </span>
                  </div>
                  <h2 className="mb-8 text-3xl font-bold text-gray-900 md:text-4xl">
                    Optimizing StudylabAI with Our Advanced Artificial
                    Intelligence Technology Stack
                  </h2>
                  <div className="mb-12 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500">
                        <span className="text-xs font-bold text-white">R</span>
                      </div>
                      <span className="font-medium text-cyan-700">
                        React JS
                      </span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black">
                        <span className="text-xs font-bold text-white">N</span>
                      </div>
                      <span className="font-medium text-gray-700">Next JS</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500">
                        <span className="text-xs font-bold text-white">P</span>
                      </div>
                      <span className="font-medium text-yellow-700">
                        Python
                      </span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500">
                        <span className="text-xs font-bold text-white">O</span>
                      </div>
                      <span className="font-medium text-green-700">OpenAI</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-teal-500">
                        <span className="text-xs font-bold text-white">F</span>
                      </div>
                      <span className="font-medium text-teal-700">FastAPI</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500">
                        <span className="text-xs font-bold text-white">G</span>
                      </div>
                      <span className="font-medium text-blue-700">
                        Google API
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-gray-200">
                    <div className="grid grid-cols-2 border-b border-gray-200 bg-cyan-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-semibold text-cyan-700">
                        Tools & Technologies
                      </div>
                      <div className="px-6 py-4 font-semibold text-cyan-700">
                        Description
                      </div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-gray-200 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        Frontend Development
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        • Utilized ReactJS to build a dynamic, responsive, and
                        user-friendly web interface.
                      </div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-gray-200 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        Backend Development
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        • Implemented using NestJS, ensuring a scalable,
                        modular, and efficient server-side architecture.
                      </div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-gray-200 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        AI Server
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        <div className="space-y-1">
                          <div>• Implemented using Python</div>
                          <div>
                            • Used OpenAI APIs to enable intelligent features
                            such as speech interpretation, text generation, and
                            smart responses.
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-gray-200 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        Database Management
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        • Firebase was used for secure user authentication,
                        real-time database storage, and efficient
                        backend-as-a-service capabilities.
                      </div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-gray-200 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        Voice Integration
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        • Integrated ElevenLabs Voice APIs for real-time voice
                        communication and interaction within the application.
                      </div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-gray-200 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        Speech Processing
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        <div className="space-y-1">
                          <div>
                            • Leveraged Google API Speech-to-Text services for
                            highly accurate and real-time voice-to-text
                            conversion.
                          </div>
                          <div>
                            • Implemented Voice Activity Detector (VAD) to
                            detect when users start and stop speaking,
                            optimizing voice data handling and improving system
                            responsiveness.
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 border-b border-gray-200 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        Containerization And Deployment
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        • Employed Docker to containerize application services,
                        ensuring consistency across different environments and
                        simplifying deployment.
                      </div>
                    </div>
                    <div className="grid grid-cols-2 transition-colors hover:bg-gray-50">
                      <div className="border-r border-gray-200 px-6 py-4 font-medium text-gray-900">
                        Development Tools
                      </div>
                      <div className="px-6 py-4 text-gray-600">
                        • Visual Studio Code (VS Code) was used to enhance
                        development efficiency and collaboration.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-4xl font-bold text-gray-900 md:text-5xl">
            The Challenge
          </h2>
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="space-y-12">
              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0">
                  <svg
                    className="h-6 w-6 text-cyan-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-4 text-2xl font-bold text-gray-800">
                    Training AI on Multiple Subjects and Grades
                  </h3>
                  <p className="text-lg leading-relaxed text-gray-600">
                    One of the biggest challenges was training the AI-based
                    learning system across various subjects and grade levels. To
                    ensure subject mastery, we needed large, structured datasets
                    aligned with school standards. This helped the platform
                    support different topics in the real-world implementation of
                    AI in K-12 education, from basic math to advanced science.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0">
                  <svg
                    className="h-6 w-6 text-cyan-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-4 text-2xl font-bold text-gray-800">
                    Creating a Prompt Loop for Accurate AI Responses
                  </h3>
                  <p className="text-lg leading-relaxed text-gray-600">
                    We built a smart prompt loop to help the AI respond
                    accurately and stay on track during conversations. It had to
                    adapt to the student&#39;s level and input in real time,
                    which is key for delivering custom learning paths with AI
                    and maintaining an engaging learning experience.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0">
                  <svg
                    className="h-6 w-6 text-cyan-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-4 text-2xl font-bold text-gray-800">
                    Real-Time Personalization Without Delay
                  </h3>
                  <p className="text-lg leading-relaxed text-gray-600">
                    Delivering adaptive learning technology without lag was a
                    technical hurdle. To create fast, personalized responses for
                    students, we optimized how the AI learning platform
                    processes input and used performance techniques to reduce
                    delay—making the experience smooth and real-time.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src=""
                alt="StudylabAI Challenge Interface Mockup"
                width={600}
                height={400}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="relative">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-500">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <span className="text-lg font-medium text-gray-600">
                  What potential use cases AI language tutor have?
                </span>
              </div>
              <h2 className="mb-8 text-4xl font-bold text-gray-900 md:text-5xl">
                The{" "}
                <span className="text-cyan-500">
                  Conversational AI Assistant For Teaching And Learning
                </span>{" "}
                Helps
              </h2>
              <Button
                variant="outline"
                className="group rounded-full border-gray-800 bg-transparent px-8 py-3 font-semibold text-gray-800 transition-all duration-300 hover:bg-gray-800 hover:text-white"
              >
                Let&#39;s create my app
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
            <div className="relative space-y-6">
              <div
                className={`process-card rounded-2xl border-2 bg-white p-8 shadow-lg transition-all duration-700 ${
                  visibleCards.includes(0)
                    ? "translate-y-0 border-cyan-200 opacity-100"
                    : "translate-y-8 border-gray-200 opacity-0"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-4 text-xl font-bold text-gray-900">
                      Personalized Education for K-12 Students
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      StudylabAI tailors learning paths for each student,
                      offering a customized experience based on skill levels,
                      subjects, and preferences. It helps
                    </p>
                  </div>
                  <div className="ml-6 text-4xl font-bold text-cyan-500">
                    01
                  </div>
                </div>
              </div>
              <div
                className={`process-card rounded-2xl border-2 bg-white p-8 shadow-lg transition-all delay-300 duration-700 ${
                  visibleCards.includes(1)
                    ? "translate-y-0 border-cyan-200 opacity-100"
                    : "translate-y-8 border-gray-200 opacity-0"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-4 text-xl font-bold text-gray-900">
                      AI Tutoring for Homework Assistance
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      Students can receive instant feedback and guidance on
                      their assignments through StudylabAI&#39;s conversational
                      AI. This real-time AI tutoring helps students improve by
                      addressing errors and reinforcing concepts on the spot.
                    </p>
                  </div>
                  <div className="ml-6 text-4xl font-bold text-cyan-500">
                    02
                  </div>
                </div>
              </div>
              <div
                className={`process-card rounded-2xl border-2 bg-white p-8 shadow-lg transition-all delay-500 duration-700 ${
                  visibleCards.includes(2)
                    ? "translate-y-0 border-cyan-200 opacity-100"
                    : "translate-y-8 border-gray-200 opacity-0"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="mb-4 text-xl font-bold text-gray-900">
                      Educational Content Creation Tools
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      StudylabAI&#39;s AI can assist educators in generating
                      personalized content, quizzes, and educational materials.
                      This feature accelerates content creation while ensuring
                      the material aligns with each student&#39;s learning needs
                      and curriculum standards.
                    </p>
                  </div>
                  <div className="ml-6 text-4xl font-bold text-cyan-500">
                    03
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600">
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <span className="text-lg font-medium text-gray-600">
                  Key Features
                </span>
              </div>
              <h2 className="mb-8 text-4xl font-bold text-gray-900 md:text-5xl">
                Powerful AI Features That Transform Learning
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold text-gray-800">
                      Adaptive Learning Algorithms
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      AI algorithms that adapt to individual learning patterns
                      and adjust difficulty levels in real-time
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold text-gray-800">
                      Natural Language Processing
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      Advanced NLP capabilities for understanding student
                      queries and providing contextual responses
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold text-gray-800">
                      Real-time Assessment
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      Instant evaluation and feedback system that tracks
                      progress and identifies learning gaps
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-bold text-gray-800">
                      Multi-modal Learning Support
                    </h3>
                    <p className="leading-relaxed text-gray-600">
                      Support for visual, auditory, and kinesthetic learning
                      styles with diverse content formats
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="StudylabAI Key Features - Required: 600x500px"
                width={600}
                height={500}
                className="h-auto w-full rounded-2xl object-contain"
              />
              <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/50">
                <span className="text-lg font-semibold text-white">
                  Key Features Image - Required: 600x500px
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <span className="text-lg font-medium text-gray-600">
              Frequently Asked Questions
            </span>
          </div>
          <h2 className="mb-12 text-4xl font-bold text-gray-900 md:text-5xl">
            Common Questions About StudylabAI
          </h2>
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-800">
                What grade levels does StudylabAI support?
              </h3>
              <p className="text-lg leading-relaxed text-gray-600">
                StudylabAI is designed for K-12 students, supporting a wide
                range of grade levels from elementary to high school. The
                platform adapts to individual student needs, ensuring
                appropriate content for each grade.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-800">
                Can StudylabAI be used for multiple subjects?
              </h3>
              <p className="text-lg leading-relaxed text-gray-600">
                Yes, StudylabAI covers various subjects, including math,
                science, language arts, and more. The AI assistant tailors
                lessons and exercises to the specific subject and topic chosen
                by the student.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-800">
                How does the AI provide personalized feedback?
              </h3>
              <p className="text-lg leading-relaxed text-gray-600">
                The AI analyzes student responses using advanced prompt
                engineering and Large Language Models like GPT-4, providing
                instant, accurate feedback tailored to the student&#39;s
                performance and learning style.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-800">
                Is StudylabAI suitable for educators?
              </h3>
              <p className="text-lg leading-relaxed text-gray-600">
                Absolutely. StudylabAI assists educators by automating lesson
                planning, creating personalized content, and generating
                assessments, reducing manual effort and enhancing classroom
                efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="relative flex min-h-[60vh] items-center justify-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Join StudylabAI Banner - Required: 1920x1080px"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-cyan-900/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            Transform Education with StudylabAI Today
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-gray-200 md:text-xl">
            Join thousands of educators and students revolutionizing learning
            with our AI-powered platform. Experience personalized education,
            real-time feedback, and streamlined teaching tools. Start your
            journey with StudylabAI now!
          </p>
          <Button className="group rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:from-blue-700 hover:to-cyan-700 hover:shadow-xl">
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </div>
      </section>
    </div>
  );
}
