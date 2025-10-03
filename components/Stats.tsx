'use client'
import React from 'react'
import CountUp from 'react-countup'

const stats = [
    {
        id: 1,
        title: "Projects Completed",
        value: 120,
    },
    {
        id: 2,
        title: "Happy Clients",
        value: 75,
    },
    {
        id: 3,
        title: "Awards Won",
        value: 15,
    },
    {
        id: 4,
        title: "Years of Experience",
        value: 10,
    },
]

const Stats = () => {
    return (
        <section className='pt-4 pb-12 xl:pt-0 xl:pb-0'>
            <div className="container mx-auto">
                <div className='flex flex-wrap gap6 max-w-[80vw] mx-auto xl:max-w-none'>
                    {stats.map((stat) => (
                        <div key={stat.id} className='flex-1 flex gap-4 items-center justify-center xl:justify-start'>
                            <CountUp
                                end={stat.value}
                                duration={5}
                                delay={2}
                                className='text-4xl xl:text-6xl font-extrabold'
                            />
                            <p className={`${stat.title.length < 15 ? 'max-w-[100px]' : 'max-w-[150px]'} 
                                            leading-snug text-white/80`}>
                                {stat.title}
                            </p>
                        </div>

                    ))}
                </div>
            </div>
        </section>
    )
}

export default Stats