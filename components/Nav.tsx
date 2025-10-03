'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const links = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Resume', href: '/resume' },
    { name: 'Work', href: '/work' },
    { name: 'Contacts', href: '/contacts' },
]

const Nav = () => {
    const pathname = usePathname();
    return (
        <nav className='flex gap-8'>
            {links.map((link, index) => {
                return (
                    <Link
                        key={`${link.name}-${index}`}
                        href={link.href}
                        className={`${link.href === pathname && 'text-green-400 border-b-2 border-green-400'}
                        capitalize hover:text-green-400 transition-all font-medium`}
                    >
                        {link.name}
                    </Link>
                )
            })}
        </nav>
    )
}

export default Nav