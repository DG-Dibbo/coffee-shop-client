import React from 'react';
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const CoffeeCard = ({ coffee,coffees,setCoffees }) => {
    const { _id, name, photoUrl, price, quantity, chef } = coffee;
    let navigate = useNavigate()
    const handleDeleteCoffee = (_id) => {
        console.log(_id)
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed)
            if (result.isConfirmed) {

                fetch(`http://localhost:3000/coffees/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data)
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Coffee item has been deleted.",
                                icon: "success"
                            });

                            // remove coffee from UI
                            const remainingCoffees =  coffees.filter(cof => cof._id !== _id)
                            setCoffees(remainingCoffees)
                        }
                    })

            }
        });
    }

    return (
        <div className="bg-[#F4F3F0] rounded-xl shadow-md p-6 flex justify-between items-center">

            {/* Left Side Image */}
            <div className="w-32">
                <img
                    src={photoUrl}
                    alt={name}
                    className="w-full object-contain"
                />
            </div>

            {/* Middle Info */}
            <div className="flex-1 ml-6 space-y-2">
                <h2 className="text-xl font-semibold">
                    <span className="font-bold">Name:</span> {name}
                </h2>
                <p>
                    <span className="font-bold">Chef:</span> {chef}
                </p>
                <p>
                    <span className="font-bold">Price:</span> {price} Taka
                </p>
                <p>
                    <span className="font-bold">Quantity:</span> {quantity}
                </p>
            </div>

            {/* Right Side Buttons */}
            <div className="flex flex-col gap-3">

                {/* View Button */}
                <Link to={`/coffee_details/${_id}`}><button onClick={() => navigate(`/coffee_details/${_id}`)} className="btn bg-[#D2B48C] text-white border-none">
                    <FaEye />
                </button></Link>

                {/* Edit Button */}
                <Link to={`/updateCoffee/${_id}`}>
                    <button className="btn bg-[#3C2A21] text-white border-none">
                        <FaEdit />
                    </button>
                </Link>

                {/* Delete Button */}
                <button onClick={() => handleDeleteCoffee(_id)} className="btn bg-red-500 text-white border-none">
                    <FaTrash />
                </button>

            </div>
        </div>
    );
};

export default CoffeeCard;