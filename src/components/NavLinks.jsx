"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLinks = () => {
    const pathname = usePathname();

    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Career", path: "/career" }
    ];

    return (
        <ul className='flex justify-center items-center gap-6 text-gray-700'>
            {links.map(link => (
                <li key={link.path}>
                    <Link
                        href={link.path}
                        className={
                            pathname === link.path
                                ? "text-blue-600 font-bold border-b-2 border-blue-600"
                                : "hover:text-blue-400 transition"
                        }
                    >
                        {link.name}
                    </Link>
                </li>
            ))}
        </ul>
    );
};

export default NavLinks;