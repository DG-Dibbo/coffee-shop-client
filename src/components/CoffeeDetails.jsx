import React from 'react';
import { useLoaderData, Link, useNavigate } from 'react-router';
import { FaArrowLeft } from 'react-icons/fa';

const CoffeeDetails = () => {
    let navigate = useNavigate()
    const detailsCoffee = useLoaderData();
    const {
        photoUrl,
        price,
        quantity,
        supplier,
        taste,
        category,
        details,
        name,
        chef
    } = detailsCoffee;

    return (
        <div className="min-h-screen bg-[repeating-linear-gradient(
            90deg,
            #F4F3F0,
            #F4F3F0_60px,
            #E3DCD5_60px,
            #E3DCD5_120px
        )] py-10">

            {/* Back Button */}
            <div className="w-11/12 mx-auto mb-6">

                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-xl font-semibold"><FaArrowLeft />
                    Back to home</button>

                {/* <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
                    <FaArrowLeft />
                    Back to home
                </Link> */}
            </div>

            {/* Main Content */}
            <div className="w-11/12 mx-auto bg-[#F4F3F0] rounded-2xl shadow-lg p-10 flex flex-col md:flex-row items-center gap-10">

                {/* Left Image */}
                <div className="flex-1 flex justify-center">
                    <img
                        src={photoUrl}
                        alt={name}
                        className="w-72 object-contain"
                    />
                </div>

                {/* Right Details */}
                <div className="flex-1 space-y-3">
                    <h2 className="text-3xl font-bold text-[#3C2A21] mb-4">
                        Niceties
                    </h2>

                    <p><span className="font-bold">Name:</span> {name}</p>
                    <p><span className="font-bold">Chef:</span> {chef}</p>
                    <p><span className="font-bold">Price:</span> {price} Taka</p>
                    <p><span className="font-bold">Quantity:</span> {quantity}</p>
                    <p><span className="font-bold">Supplier:</span> {supplier}</p>
                    <p><span className="font-bold">Taste:</span> {taste}</p>
                    <p><span className="font-bold">Category:</span> {category}</p>
                    <p><span className="font-bold">Details:</span> {details}</p>
                </div>

            </div>
        </div>
    );
};

export default CoffeeDetails;