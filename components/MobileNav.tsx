'use client'
import React from 'react'
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet'
import { CiMenuFries } from 'react-icons/ci'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Work', href: '/work' },
    { name: 'Resume', href: '/resume' },
    { name: 'Contacts', href: '/contacts' },
]

const MobileNav = () => {
    const pathname = usePathname();
    const [open, setOpen] = React.useState(false);

    return (
        <Sheet>
            <SheetTrigger className='flex justify-center items-center'>
                <CiMenuFries
                    className='text-[32px] text-green-400'
                    onClick={() => setOpen(!open)} />
            </SheetTrigger>
            <SheetContent className='flex flex-col'>
                <div className='mt-32 mb-40 text-center text-2xl'>
                    <Link
                        href={'/'}
                        onClick={() => setOpen(false)}>
                        <h1 className='text-4xl font-semibold'>Sing <span className='text-green-400'>.</span></h1>
                    </Link>
                </div>

                <nav className='flex flex-col justify-center items-center gap-8'>
                    {links.map((link, index) => {
                        return (
                            <Link
                                key={`${link.name}-${index}`}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className={`${link.href === pathname && 'text-green-400 border-b-2 border-green-400'} 
                                            capitalize text-xl hover:text-green-400 transition-all font-medium`}
                            >
                                {link.name}
                            </Link>
                        )
                    })}
                </nav>
            </SheetContent>
        </Sheet>
    )
}

export default MobileNav