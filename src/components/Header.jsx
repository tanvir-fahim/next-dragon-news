import React from 'react';
import logo from "@/assets/logo.png";
import Image from 'next/image';
import { format } from "date-fns";

const Header = () => {
    return (
        <div className='text-center py-8 space-y-2'>
            <Image src={logo} width={300} height={200} alt='Header logo' className='mx-auto' />
            <small className="opacity-80">Journalism without fear or favor</small>
            <p className='mt-1'>
                {format(new Date(), "EEEE")},{" "}
                <span className="opacity-80">
                    {format(new Date(), "MMMM dd, yyyy")}
                </span>
            </p>
        </div>
    );
};

export default Header;