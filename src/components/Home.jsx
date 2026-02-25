import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import CoffeeCard from './CoffeeCard';


const Home = () => {
    const InitialCoffees = useLoaderData()
    console.log(InitialCoffees)
    const [Coffee, setCoffee] = useState(InitialCoffees)
    return (
        <div>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {
                    Coffee.map(coffee => <CoffeeCard
                        coffees={Coffee}
                        setCoffees={setCoffee}
                        key={coffee._id}
                        coffee={coffee}></CoffeeCard>)
                }
            </div>
        </div>
    );
};

export default Home;