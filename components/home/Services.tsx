import React from 'react';
import { FaCheckCircle, FaCode, FaDesktop, FaLaptopCode, FaMobileAlt, FaTools } from 'react-icons/fa';

export default function Services() {
    const services = [
        {
            title: 'Software Development',
            description:
                'I develop practical and user-friendly software solutions designed to solve real-world problems and improve digital experiences.',
            icon: FaCode,
            offerings: [
                {
                    icon: FaLaptopCode,
                    name: 'Web Applications',
                },
                {
                    icon: FaMobileAlt,
                    name: 'Android Applications',
                },
                {
                    icon: FaDesktop,
                    name: 'Desktop Applications',
                },
            ],
        },
        {
            title: 'IT Support',
            description:
                'I provide technical assistance to help individuals and businesses maintain reliable computer systems and resolve everyday IT challenges.',
            icon: FaTools,
            offerings: [
                {
                    icon: FaCheckCircle,
                    name: 'Computer Troubleshooting',
                },
                {
                    icon: FaCheckCircle,
                    name: 'Software Installation & Configuration',
                },
                {
                    icon: FaCheckCircle,
                    name: 'Hardware & Software Maintenance',
                },
                {
                    icon: FaCheckCircle,
                    name: 'Technical Assistance',
                },
            ],
        },
    ];
    return (
        <div className="bg-white p-6">

            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="mb-10 text-center">

                    <h2 className="mt-3 text-4xl font-extrabold text-gray-900 md:text-5xl">
                        What I do
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-500">
                        I offer software development and IT support services,
                        combining technical knowledge and problem-solving
                        skills to deliver practical solutions.
                    </p>
                </div>

                {/* Service Cards */}
                <div className="grid gap-8 md:grid-cols-2">

                    {services.map((service) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={service.title}
                                className="group rounded-3xl border border-gray-200 bg-gray-50 p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:bg-white hover:shadow-xl md:p-10"
                            >

                                {/* Card Header */}
                                <div>
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-purple-600 text-2xl text-white shadow-lg shadow-blue-200">
                                        <Icon />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="mt-8 text-2xl font-bold text-gray-900">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="mt-4 leading-8 text-gray-500">
                                    {service.description}
                                </p>

                                {/* Offerings */}
                                <div className="mt-8 space-y-4">
                                    {service.offerings.map((offering) => {
                                        const OfferingIcon = offering.icon;

                                        return (
                                            <div
                                                key={offering.name}
                                                className="flex items-center gap-3 text-gray-700"
                                            >
                                                <OfferingIcon className="shrink-0 text-blue-600" />
                                                <span className="text-sm font-medium">
                                                    {offering.name}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>
        </div>
    )
}
