import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {

    const projects = [
        {
            title: 'Portfolio Website',
            description:
                'A personal portfolio website showcasing my skills, experience, projects and professional background.',
            image: '/projects/portfolio.png',
            technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
            link: 'https://github.com/',
        },
        {
            title: 'E-commerce Website',
            description:
                'An online shopping platform where users can explore products, add items to their cart and place orders.',
            image: '/projects/ecommerce.png',
            technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
            link: 'https://github.com/',
        },
    ];

    return (
        <div className='mx-auto max-w-7xl'>

            <div className='flex justify-center my-4'>
                <h1 className='text-4xl font-bold'>My Recent Projects</h1>
            </div>

            <div className='grid gap-10 md:grid-cols-2 mx-4 mb-2'>
                {projects.map((project) => (
                    <div
                        key={project.title}
                        className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >

                        {/* Project Image */}
                        <div className="relative h-64 overflow-hidden bg-gray-100">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover transition duration-500 group-hover:scale-105"
                            />
                        </div>

                        {/* Project Details */}
                        <div className="p-7">

                            <h3 className="text-2xl font-bold text-gray-900">
                                {project.title}
                            </h3>

                            <p className="mt-4 leading-7 text-gray-500">
                                {project.description}
                            </p>

                            {/* Technologies */}
                            <div className="mt-6 flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Project Link */}
                            <Link
                                href={project.link}
                                target="_blank"
                                className="mt-8 inline-flex items-center gap-3 font-semibold text-blue-600 transition hover:gap-5"
                            >
                                View Project
                                <FaExternalLinkAlt size={13} />
                            </Link>

                        </div>
                    </div>
                ))}
            </div>

            <div className="my-3 flex justify-center items-center">
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
                >
                    View All Projects
                    <FaArrowRight />
                </Link>
            </div>

        </div>
    )
}
