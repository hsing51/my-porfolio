'use client'
import React from 'react'
import { BsArrowDownRight } from 'react-icons/bs'
import { motion } from 'framer-motion'
import Link from 'next/link'

const services = [
    {
        id: 1,
        num: '01',
        title: 'Web Development',
        description: 'I build responsive and dynamic websites using modern technologies like React, Next.js, and Node.js.',
        href: '#',
    },
    {
        id: 2,
        num: '02',
        title: 'UI/UX Design',
        description: 'I create user-friendly interfaces and engaging user experiences with a focus on usability and aesthetics.',
        href: '#',
    },
    {
        id: 3,
        num: '03',
        title: 'SEO Optimization',
        description: 'I optimize websites to improve search engine rankings and increase organic traffic through effective SEO strategies.',
        href: '#',
    },
    {
        id: 4,
        num: '04',
        title: 'App Development',
        description: 'I optimize websites to improve search engine rankings and increase organic traffic through effective SEO strategies.',
        href: '#',
    },
]

const page = () => {
    return (
        <section className='min-h-[80vh] flex flex-col justify-center py-12 xl:py-0'>
            <div className='container mx-auto'>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: 'easeIn' } }}
                    className='grid grid-cols-1 md:grid-cols-2 gap-[60px]'
                >
                    {services.map((service, index) => (
                        <div
                            key={`${service.id}-${index}`}
                            className='flex-1 flex flex-col gap-6 justify-center group'
                        >
                            <div className='w-full flex justify-between items-center'>
                                <div className='text-5xl font-extrabold text-outline group-hover:text-green-400
                                                text-transparent transition-all duration-500'>
                                    {service.num}
                                </div>
                                <Link
                                    href={service.href}
                                    className='w-[70px] h-[70px] rounded-full bg-white group-hover:bg-green-400 flex
                                               transition-all duration-500 items-center group-hover:-rotate-45 justify-center'
                                >
                                    <BsArrowDownRight className='text-black text-3xl' />
                                </Link>
                            </div>
                            <h2 className='text-[42px] font-bold leading-none text-white group-hover:text-green-400 
                                           transition-all duration-500'>
                                {service.title}
                            </h2>
                            <p className='text-white/60'>{service.description}</p>
                            <div className='border-b border-white/20 w-full'>

                            </div>
                        </div>
                    ))}

                </motion.div>
            </div>
        </section>
    )
}

export default page