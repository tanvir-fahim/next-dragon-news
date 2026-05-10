import Image from 'next/image';
import Link from 'next/link';
import userAvater from "@/assets/user.png";
import NavLinks from './NavLinks';

const Navbar = () => {
    return (
        <div className='max-w-6xl mx-auto flex flex-col sm:flex-row items-center m-8 gap-4'>

            <div className='hidden sm:block flex-1'></div>

            <div className='flex-1 flex justify-center order-1'>
                <NavLinks />
            </div>

            <div className='flex-1 flex justify-center sm:justify-end items-center gap-2 order-2'>
                <Image src={userAvater} alt="User Avatar" width={40} height={40} />
                <Link href="/login">
                    <button className='btn btn-neutral px-8'>Login</button>
                </Link>
            </div>
        </div>
    );
};

export default Navbar;