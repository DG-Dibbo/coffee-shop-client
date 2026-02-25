import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/header';

const MainLayout = () => {
    return (
        <div>
            <Header></Header>
            <div className='max-w-7xl mx-auto text-center'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default MainLayout;