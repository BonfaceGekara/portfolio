'use client'
import React, { useEffect, useState } from 'react';

export default function Copyright() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <p className="text-sm text-gray-500">
            &copy; {year} BM Portfolio. All rights reserved.
        </p>
    )
}
