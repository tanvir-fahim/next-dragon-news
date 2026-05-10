import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import NewsMarquee from '@/components/NewsMarquee';
import React from 'react';

const MainPageLayout = ({ children }) => {
    return (
        <div>
            <Header />
            <NewsMarquee />
            <Navbar />
            {children}
        </div>
    );
};

export default MainPageLayout;