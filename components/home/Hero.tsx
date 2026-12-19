import Image from 'next/image';
import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
    return (
        <div className="mx-auto max-w-7xl px-6 py-4">

            <div className="grid items-center gap-12 md:grid-cols-5">

                <div className='col-span-3'>

                    <h1 className="text-5xl font-extrabold text-gray-900 md:text-6xl">
                        Hi, I'm
                        <span className="mt-2 block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Bonface Gekara
                        </span>
                    </h1>

                    <p className="mt-4 text-lg leading-8 text-gray-600">
                        I am an Information Technology graduate with a strong
                        interest in software development and modern technologies.
                        I enjoy building responsive websites, developing
                        applications, solving technical problems and turning
                        creative ideas into practical digital solutions.
                        I am passionate about learning new technologies and
                        continuously improving my skills as a software developer.
                    </p>

                    {/* Social Links */}
                    <div className="mt-10">
                        <p className="flex justify-center mb-4 text-sm font-semibold uppercase text-gray-400">
                            Connect with me
                        </p>

                        <div className="flex justify-center items-center gap-5">

                            <Link
                                href="https://www.linkedin.com/"
                                target="_blank"
                                aria-label="LinkedIn"
                                className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-2xl text-blue-600 transition hover:-translate-y-1 hover:bg-blue-600 hover:text-white"
                            >
                                <FaLinkedin />
                            </Link>

                            <Link
                                href="https://github.com/"
                                target="_blank"
                                aria-label="GitHub"
                                className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-800 transition hover:-translate-y-1 hover:bg-gray-900 hover:text-white"
                            >
                                <FaGithub />
                            </Link>

                        </div>
                    </div>

                </div>

                <div className="col-span-2 flex justify-center md:justify-end">

                    <div className="relative h-72 w-72 overflow-hidden rounded-full border-8 border-white shadow-2xl ring-4 ring-blue-100 md:h-96 md:w-96">

                        <Image
                            src="/profile.png"
                            alt="My profile picture"
                            fill
                            className="object-cover"
                        />

                    </div>

                </div>

            </div>

        </div>
    );
}
