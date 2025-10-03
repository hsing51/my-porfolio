'use client'
import React from 'react'

import { FaCss3, FaHtml5, FaJs, FaNodeJs, FaReact } from 'react-icons/fa'
import { SiTailwindcss } from 'react-icons/si'
import { RiNextjsFill } from "react-icons/ri";
import { motion } from 'framer-motion'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TabsContent } from '@radix-ui/react-tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const about = {
    title: 'About me',
    description: `I'm a software developer with a passion for creating web applications. I have experience in both frontend and backend development, and I'm always eager to learn new technologies and improve my skills. In my free time, I enjoy hiking, reading, and exploring new places.`,
    info: [
        {
            name: 'Name',
            value: 'H Sing',
        },
        {
            name: 'Experience',
            value: '5 Years',
        },
        {
            name: 'Email',
            value: 'hsingdev51@gmail.com'
        },
        {
            name: 'Phone',
            value: '+84 123 456 7890'
        },
        {
            name: 'Nationlity',
            value: 'Vietnamese'
        },
        {
            name: 'Address',
            value: '123 Main St, City, Country'
        },
        {
            name: 'Freelance',
            value: 'Available'
        },
        {
            name: 'Languages',
            value: 'English, Vietnamese'
        }
    ]
}

const experience = {
    title: 'My Experience',
    description: 'I have worked on a variety of projects, ranging from small business websites to large-scale web applications. My experience includes:',
    items: [
        {
            id: 1,
            title: 'Frontend Development',
            description: 'Building responsive and user-friendly interfaces using React, Next.js, and Tailwind CSS.',
            company: 'Tech Solutions',
            date: '2019 - Present',
            icon: '/assets/resume/code.svg',
        },
        {
            id: 2,
            title: 'Backend Development',
            description: 'Creating robust and scalable backend systems with Node.js, Express, and MongoDB.',
            company: 'Tech Solutions',
            date: '2020 - Present',
            icon: '/assets/resume/server.svg',
        },
        {
            id: 3,
            title: 'Full-Stack Development',
            description: 'Developing end-to-end web applications, integrating frontend and backend technologies.',
            company: 'Tech Solutions',
            date: '2021 - Present',
            icon: '/assets/resume/fullstack.svg',
        }
    ]
}

const education = {
    title: 'My Education',
    description: 'I have a strong educational background in computer science and web development. My formal education includes:',
    items: [
        {
            id: 1,
            title: 'Software in Computer Science',
            description: 'University of Technology',
            date: '2015 - 2019',
        },
        {
            id: 2,
            title: 'High School Diploma',
            description: 'City High School',
            date: '2012 - 2015',
        }
    ]
}

const skills = {
    title: 'My Skills',
    description: 'I possess a diverse set of skills that enable me to tackle various aspects of web development. My key skills include:',
    items: [
        {
            id: 1,
            name: 'JavaScript',
            icon: <FaJs />
        },
        {
            id: 2,
            name: 'React',
            icon: <FaReact />
        },
        {
            id: 3,
            name: 'Next.js',
            icon: <RiNextjsFill />
        },
        {
            id: 4,
            name: 'Node.js',
            icon: <FaNodeJs />
        },
        {
            id: 5,
            name: 'Css',
            icon: <FaCss3 />
        },
        {
            id: 6,
            name: 'Tailwind css',
            icon: <SiTailwindcss />
        },
        {
            id: 7,
            name: 'HTML',
            icon: <FaHtml5 />
        }
    ]
}

const page = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: 'easeIn' } }}
            className='min-h-[80vh] flex items-center justify-center py-12 xl:py-0'
        >
            <div className='container mx-auto'>
                <Tabs
                    defaultValue='about'
                    className='flex flex-col xl:flex-row gap-[60px]'
                >
                    <TabsList className='flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6'>
                        <TabsTrigger value='experience'>
                            Experience
                        </TabsTrigger>
                        <TabsTrigger value='education'>
                            Education
                        </TabsTrigger>
                        <TabsTrigger value='skills'>
                            Skills
                        </TabsTrigger>
                        <TabsTrigger value='about'>
                            About Me
                        </TabsTrigger>
                    </TabsList>

                    <div className='min-h-[70vh] w-full'>
                        <TabsContent value='experience' className='w-full'>
                            <div className='flex flex-col gap-[30px] text-center xl:text-left'>
                                <h3 className='text-4xl font-bold'>{experience.title}</h3>
                                <p className='max-w-[600px] text-white/60 mx-auto xl:mx-0'>
                                    {experience.description}
                                </p>
                                <ScrollArea className='h-[400px]'>
                                    <ul className='grid grid-cols-1 lg:grid-cols-2 gap-[30px]'>
                                        {experience.items.map((item, index) => (
                                            <li
                                                key={`${item.id}-${index}`}
                                                className='bg-[#232329] h-[184px] px-10 rounded-xl flex flex-col py-6 gap-1
                                                            justify-center items-center lg:items-start'>
                                                <span className='text-green-400'>{item.date}</span>
                                                <h3 className='text-xl max-w-fit min-h-[60px]'>
                                                    {item.title}
                                                </h3>
                                                <div className='flex items-center gap-3'>
                                                    <span className='w-[6px] h-[6px] rounded-full bg-green-400'></span>
                                                    <p className='text-white/60'>{item.company}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </ScrollArea>
                            </div>
                        </TabsContent>
                        <TabsContent value='education' className='w-full'>
                            <div className='flex flex-col gap-[30px] text-center xl:text-left'>
                                <h3 className='text-4xl font-bold'>{education.title}</h3>
                                <p className='max-w-[600px] text-white/60 mx-auto xl:mx-0'>
                                    {education.description}
                                </p>
                                <ScrollArea className='h-[400px]'>
                                    <ul className='grid grid-cols-1 lg:grid-cols-2 gap-[30px]'>
                                        {education.items.map((item, index) => (
                                            <li
                                                key={`${item.id}-${index}`}
                                                className='bg-[#232329] h-[184px] px-10 rounded-xl flex flex-col py-6 gap-1
                                                            justify-center items-center lg:items-start'>
                                                <span className='text-green-400'>{item.date}</span>
                                                <h3 className='text-xl max-w-fit min-h-[60px] '>
                                                    {item.title}
                                                </h3>
                                                <div className='flex items-center gap-3'>
                                                    <span className='w-[6px] h-[6px] rounded-full bg-green-400'></span>
                                                    <p className='text-white/60'>{item.description}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </ScrollArea>
                            </div>
                        </TabsContent>
                        <TabsContent value='skills' className='w-full'>
                            <div className='flex flex-col gap-[30px] text-center xl:text-left'>
                                <h3 className='text-4xl font-bold'>{skills.title}</h3>
                                <p className='max-w-[600px] text-white/60 mx-auto xl:mx-0'>
                                    {skills.description}
                                </p>
                                <ScrollArea className='h-[400px]'>
                                    <ul className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]'>
                                        {skills.items.map((item, index) => (
                                            <li key={`${item.id}-${index}`}>
                                                <TooltipProvider delayDuration={100}>
                                                    <Tooltip>
                                                        <TooltipTrigger className='w-full h-[150px] bg-[#232329] rounded-xl flex justify-center 
                                                                                  items-center group'>
                                                            <div className='text-6xl group-hover:text-green-400 transition-all duration-300 '>
                                                                {item.icon}
                                                            </div>
                                                        </TooltipTrigger>
                                                        <TooltipContent>
                                                            <p className='text-sm capitalize'>{item.name}</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>

                                            </li>
                                        ))}
                                    </ul>
                                </ScrollArea>
                            </div>
                        </TabsContent>
                        <TabsContent value='about' className='w-full text-center xl:text-left'>
                            <div className='flex flex-col gap-[30px]'>
                                <h3 className='text-4xl font-bold'>{about.title}</h3>
                                <p className='max-w-[600px] text-white/60 mx-auto xl:mx-0'>{about.description}</p>
                                <ul className='grid grid-cols-1 xl:grid-cols-2 gap-y-6 mx-auto xl:mx-0'>
                                    {about.info.map((item, index) => (
                                        <li key={`${item.name}-${index}`}
                                            className='flex gap-4 justify-center xl:justify-start'>
                                            <span className='text-white/60'>{item.name}:</span>
                                            <span className='text-white text-xl'>{item.value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </motion.div>
    )
}

export default page