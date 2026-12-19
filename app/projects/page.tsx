
import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        title: 'Portfolio Website',
        description:
            'A personal portfolio website built to showcase my skills, projects and professional background.',
        image: '/projects/portfolio.png',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        github: 'https://github.com/',
        demo: '',
    },
    {
        title: 'Furniture Shop',
        description:
            'An e-commerce platform where users can explore furniture products and place orders online.',
        image: '/projects/furniture.png',
        technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
        github: 'https://github.com/',
        demo: '',
    },
];

export default function ProjectsPage() {
    return (
        <main className="min-h-screen bg-[#fafaff] px-6 pb-20 pt-32">

            <div className="mx-auto max-w-7xl">

                {/* Title and Description */}
                <div className="mb-14">
                    <h1 className="text-4xl font-extrabold text-gray-900 md:text-5xl">
                        My Projects
                    </h1>

                    <p className="mt-5 max-w-2xl leading-8 text-gray-500">
                        Here are some of the projects I have worked on,
                        demonstrating my skills in software development,
                        problem-solving and modern technologies.
                    </p>
                </div>

                {/* Projects List */}
                <div className="grid gap-8 md:grid-cols-2">

                    {projects.map((project) => (
                        <div
                            key={project.title}
                            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >

                            {/* Project Image */}
                            <div className="relative h-60 bg-gray-100">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Project Details */}
                            <div className="p-6">

                                <h2 className="text-xl font-bold text-gray-900">
                                    {project.title}
                                </h2>

                                <p className="mt-3 leading-7 text-gray-500">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-600"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="mt-7 flex gap-5">
                                    <Link
                                        href={project.github}
                                        target="_blank"
                                        className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-blue-600"
                                    >
                                        <FaGithub />
                                        GitHub
                                    </Link>

                                    {project.demo && (
                                        <Link
                                            href={project.demo}
                                            target="_blank"
                                            className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                                        >
                                            <FaExternalLinkAlt />
                                            Live Demo
                                        </Link>
                                    )}
                                </div>

                            </div>
                        </div>
                    ))}

                </div>

                <div className='flex justify-center mt-4'>

                    <button type='button' className='px-6 py-3 text-white rounded-xl bg-blue-500 cursor-pointer'>Load more</button>

                </div>

            </div>
        </main>
    );
}
