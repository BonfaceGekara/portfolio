
import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Copyright from './Copyright';

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white px-6 py-8">
            <div className="mx-auto flex max-w-7xl items-center justify-center">

                <Copyright />

            </div>
        </footer>
    );
}
