import React from 'react';
import { RingLoader } from 'react-spinners';

const Header = () => {
    return (
        <div>
            <h2 className='text-center text-7xl font-bold mb-4'>Coffee Shop <RingLoader /></h2>
        </div>
    );
};

export default Header;