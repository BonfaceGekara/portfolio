import Link from 'next/link';
import React from 'react'
import { FaMoon } from 'react-icons/fa';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Projects', href: '/projects' },
    { name: 'Resume', href: '/resume' },
    { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
    return (
        <nav className='fixed top-0 left-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-lg'>

            <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10'>

                <Link href='/'>
                    <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-blue-600 to-purple-600 text-xl font-extrabold text-white shadow-lg shadow-blue-200'>
                        BG
                    </div>
                </Link>

                <div className='hidden items-center gap-8 md:flex'>
                    {navLinks.map((navLink) => (
                        <Link key={navLink.name} href={navLink.href}
                            className='text-sm font-semibold text-gray-600 transition-all duration-300 hover:text-blue-600'>
                            {navLink.name}
                        </Link>
                    ))}
                </div>

                <div className='flex items-center gap-3'>
                    <Link href='/documents' className='rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700'>
                        Documents
                    </Link>
                    <button className='flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600'>
                        <span><FaMoon size={16} /></span>
                    </button>
                </div>

            </div>

        </nav>
    )
}
