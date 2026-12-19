import Hero from '@/components/home/Hero';
import Projects from '@/components/home/Projects';
import Services from '@/components/home/Services';
import Link from 'next/link';

export default function page() {
  return (
    <div>

      <main className='pt-24'>
        {/* About Me*/}
        <Hero />
        <hr className='text-gray-300' />

        {/*my recent projects */}
        <Projects />
        <hr className='text-gray-300' />

        <Services />
        <hr className='text-gray-300' />


        <div className="mx-auto max-w-7xl p-6">
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 text-center shadow-2xl shadow-blue-200 md:px-16">

            <div className="relative z-10">

              <h1 className="mt-6 text-3xl font-extrabold text-white md:text-5xl">
                Want to Communicate?
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-blue-100 md:text-lg">
                Do you need a software project, IT support,
                or have an idea you'd like to bring to life? Let's talk!
              </p>

              <Link
                href="/contact"
                className="mt-9 inline-flex items-center justify-center rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
              >
                Contact Me
                <span className="ml-3 text-xl">→</span>
              </Link>
            </div>

          </div>
        </div>


      </main>


    </div>
  )
}
