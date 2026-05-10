import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white px-4">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-900">404</h1>
                <p className="mt-4 text-lg text-gray-600">
                    Sorry, the page you are looking for does not exist.
                </p>

                <div className="mt-6">
                    <Link
                        href="/"
                        className="inline-block rounded-2xl bg-black px-6 py-3 text-white text-sm font-medium shadow-md hover:bg-gray-800 transition"
                    >
                        Go Back Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFoundPage;