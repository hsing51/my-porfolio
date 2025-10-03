'use client'
import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { BsArrowUpRight, BsGithub } from 'react-icons/bs'
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image'
import WorkSliderBtns from '@/components/WorkSliderBtns'

const projects = [
    {
        id: "01",
        title: 'Project One',
        category: 'frontend',
        description: 'Description for project one.',
        stack: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'Tailwind CSS'],
        image: '/images/work/thumb1.png',
        live: '',
        repo: ''
    },
    {
        id: "02",
        title: 'Project Two',
        category: 'backend',
        description: 'Description for project two.',
        stack: ['Django', 'PostgreSQL', 'AWS', 'Docker', 'GraphQL', 'Redis'],
        image: '/images/work/thumb2.png',
        live: '',
        repo: ''
    },
    {
        id: "03",
        title: 'Project Three',
        category: 'fullstack',
        description: 'Description for project three.',
        stack: ['Vue.js', 'Firebase', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Express'],
        image: '/images/work/thumb3.png',
        live: '',
        repo: ''
    },
]

const page = () => {
    const [project, setProject] = React.useState(projects[0]);

    const handleSlideChange = (swiper: any) => {
        const currentIndex = swiper.activeIndex;
        setProject(projects[currentIndex]);
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: 'easeIn' } }}
            className='min-h-[80vh] flex flex-col justify-center py-12 xl:py-0'
        >
            <div className="container mx-auto">
                <div className='flex flex-col xl:flex-row xl:gap-[30px]'>
                    <div className='w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none'>
                        <div className='flex flex-col gap-[30px] h-[50%]'>
                            <div className='text-8xl leading-none font-extrabold text-transparent text-outline'>
                                {project.id}
                            </div>
                            <h2
                                className='text-[42px] font-bold leading-none text-white group-hover:text-green-400 
                                           transition-all duration-500 capitalize'>
                                {project.category} project
                            </h2>

                            <p className='text-white/60'>{project.description}</p>
                            <ul className='flex flex-wrap gap-4'>
                                {project.stack.map((tech, index) => (
                                    <li key={index} className='text-lg text-green-300 font-normal leading-3'>
                                        {tech}
                                        {index !== project.stack.length - 1 && ', '}
                                    </li>
                                ))}
                            </ul>

                            <div className='border border-white/20' />

                            <div className='flex items-center gap-4'>
                                <Link href={project.live}>
                                    <TooltipProvider delayDuration={100}>
                                        <Tooltip>
                                            <TooltipTrigger className='w-[70px] cursor-pointer h-[70px] rounded-full bg-white/5 flex items-center justify-center group'>
                                                <BsArrowUpRight className='text-white text-3xl group-hover:text-green-400' />
                                            </TooltipTrigger>

                                            <TooltipContent>
                                                <p>Live project</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </Link>
                                <Link href={project.repo}>
                                    <TooltipProvider delayDuration={100}>
                                        <Tooltip>
                                            <TooltipTrigger className='w-[70px] h-[70px] cursor-pointer rounded-full bg-white/5 flex items-center justify-center group'>
                                                <BsGithub className='text-white text-3xl group-hover:text-green-400' />
                                            </TooltipTrigger>

                                            <TooltipContent>
                                                <p>Github repositories</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className='w-full xl:w-[50%]'>
                        <Swiper
                            spaceBetween={30}
                            slidesPerView={1}
                            className='xl:h-[520px] mb-12'
                            onSlideChange={handleSlideChange}
                        >
                            {projects.map((project) => (
                                <SwiperSlide>
                                    <div className='h-[460px] relative group flex justify-center items-center bg-pink-50/20'>
                                        <div className='absolute top-0 bottom-0 w-full h-full bg-black/10 z-10' />

                                        <div className='relative w-full h-full'>
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                className='object-cover xl:h-[460px] xl:w-auto transition-all duration-500'
                                            />
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}

                            <WorkSliderBtns
                                containerStyles='flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none'
                                btnStyles='bg-green-400 hover:bg-green-400 text-black text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all duration-500 cursor-pointer'
                            />
                        </Swiper>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default page