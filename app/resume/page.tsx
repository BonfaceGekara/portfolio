
import {
    FaGraduationCap,
    FaBriefcase,
    FaCode,
    FaCertificate,
} from 'react-icons/fa';

export default function Resume() {
    return (
        <main className="min-h-screen bg-[#fafaff] px-6 py-20">

            <div className="mx-auto max-w-5xl">

                {/* Page Heading */}
                <div className="mb-6">

                    <h1 className="mt-3 text-4xl font-extrabold text-gray-900 md:text-5xl">
                        My Resume
                    </h1>

                </div>

                {/* Education */}
                <section className="mb-14">
                    <h2 className="mb-7 flex items-center gap-3 text-2xl font-bold text-gray-900">
                        <FaGraduationCap className="text-blue-600" />
                        Education
                    </h2>

                    <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">

                        <h3 className="mt-2 text-xl font-bold text-gray-900">
                            Jomo Kenyatta University of Agriculture and Technology (JKUAT)
                            <span className="ml-5 text-sm font-semibold text-blue-600">
                                2022 - 2026
                            </span>
                        </h3>

                        <p className="mt-2 text-gray-500 text-2xl">
                            Bachelor of Science in Information Technology<br />
                            <span className='text-gray-500 text-sm'>Second Class Honours(Upper Division)</span>
                        </p>

                        <hr className='text-gray-200' />

                        <p className="mt-4 leading-7 text-gray-600">
                            Studied software development,
                            computer systems, networking, databases, cloud computing, data analytics and other
                            relevant computing disciplines.
                        </p>
                    </div>
                </section>

                {/* Experience */}
                <section className="mb-14">
                    <h2 className="mb-7 flex items-center gap-3 text-2xl font-bold text-gray-900">
                        <FaBriefcase className="text-blue-600" />
                        Experience
                    </h2>

                    <div className="space-y-6">

                        <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">

                            <h3 className="mt-2 text-xl font-bold text-gray-900">
                                ICT Attachment
                                <span className="ml-10 text-sm font-semibold text-blue-600">
                                    July 2025 - September 2025
                                </span>
                            </h3>

                            <p className="mt-2 text-gray-500">
                                The Technical and Vocational Education and Training Authority (TVETA)
                            </p>

                            <hr className='text-gray-200' />

                            <p className="mt-4 leading-7 text-gray-600">
                                I provided end-user technical support and helped maintain daily office IT operations across all departments
                            </p>
                        </div>

                    </div>
                </section>

                {/* Expertise */}
                <section className="mb-14">
                    <h2 className="mb-7 flex items-center gap-3 text-2xl font-bold text-gray-900">
                        <FaCode className="text-blue-600" />
                        Expertise
                    </h2>

                    <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">

                        <div className="flex flex-wrap gap-3">
                            {[
                                'HTML',
                                'CSS',
                                'JavaScript',
                                'TypeScript',
                                'React',
                                'Next.js',
                                'Tailwind CSS',
                                'Java',
                                'Kotlin',
                                'C#',
                                'Node.js',
                                'Prisma ORM',
                                'PostgreSQL',
                                'MongoDB',
                                'Git & GitHub',
                                'Software Development',
                                'IT Support',
                                'Data Quality Assurance',
                            ].map((skill) => (
                                <span
                                    key={skill}
                                    className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                    </div>
                </section>

                {/* Certifications */}
                <section>
                    <h2 className="mb-7 flex items-center gap-3 text-2xl font-bold text-gray-900">
                        <FaCertificate className="text-blue-600" />
                        Certifications
                    </h2>

                    <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">

                        <ul className="space-y-4 text-gray-700">
                            <li>
                                HCIA DataCom
                            </li>

                        </ul>

                    </div>
                </section>

            </div>
        </main>
    );
}
