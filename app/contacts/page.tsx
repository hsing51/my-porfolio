'use client'
import React from 'react'
import { FaEnvelope, FaMapMarkedAlt, FaPhoneAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

const info = [
  {
    icon: <FaPhoneAlt />,
    title: 'Phone',
    desciption: '+123 456 7890',
  },
  {
    icon: <FaEnvelope />,
    title: 'Email',
    desciption: 'hsingdev51@gmail.com'
  },
  {
    icon: <FaMapMarkedAlt />,
    title: 'Address',
    desciption: '123 Street, City, Country'
  }
]

const page = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5, ease: 'easeInOut' } }}
      className='py-6'
    >
      <div className="container mx-auto">
        <div className='flex flex-col xl:flex-row gap-[30px]'>
          <div className='xl:w-[54%] order-2 xl:order-none'>
            <form className='flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl'>
              <h3 className='text-4xl text-green-400 font-medium'>Let's work together</h3>
              <p className='text-white/60'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem voluptate praesentium dolorum omnis quam quae vitae deleniti ea dignissimos numquam accusantium, reprehenderit eos, id dolore tempora, itaque asperiores inventore quod.
              </p>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <Input
                  type='firstname'
                  placeholder='First Name'
                />
                <Input
                  type='lastname'
                  placeholder='Last Name'
                />
                <Input
                  type='email'
                  placeholder='Email Address'
                />
                <Input
                  type='phone'
                  placeholder='Phone Name'
                />
              </div>

              <Select>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder="Select a service"></SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Select a service</SelectLabel>
                    <SelectItem value='est'>Web Development</SelectItem>
                    <SelectItem value='cst'>UI/UX Design</SelectItem>
                    <SelectItem value='mst'>App Development</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Textarea
                className='h-[200px]'
                placeholder='Type your message here.'
              />
              <Button size='md' className='max-w-40'>
                Send Message
              </Button>
            </form>
          </div>
          <div className='flex-1 flex items-center xl:justify-center order-1 xl:order-none mb-8 xl:mb-0'>
            <ul className='flex flex-col gap-10'>
              {info.map((item, index) => (
                <li key={index} className='flex items-center gap-6'>
                  <div className='w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] 
                                text-green-400 rounded-md flex items-center justify-center'>
                    <div>{item.icon}</div>
                  </div>
                  <div className='flex-1'>
                    <p className='text-white/60 text-sm font-normal'>{item.title}</p>
                    <h3 className='text-lg text-white font-medium'>{item.desciption}</h3>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

export default page