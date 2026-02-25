import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdateCoffee = () => {
    const data = useLoaderData()
    console.log(data)
    const handleUpdatedCoffee = (e) => {
        e.preventDefault()
        const form = e.target
        const formData = new FormData(form)
        const updatedCoffee = Object.fromEntries(formData.entries())
        console.log(updatedCoffee)

        // set updated data in the DB
        fetch(`http://localhost:3000/coffees/${data._id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedCoffee)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-center",
                        icon: "success",
                        title: "Your Coffee has been updated",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
                else{
                    alert('Change your value. Its already entired')
                }
                console.log('After add to data in db', data)
            })
    }
    return (
        <div>
            <div className=''>
                <h3 className='text-5xl font-bold'>Update Coffee</h3>
            </div>
            <form onSubmit={handleUpdatedCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Name</label>
                        <input defaultValue={data.name} type="text" className="input w-full" name='name' placeholder="Enter Coffee Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Quantity</label>
                        <input defaultValue={data.quantity} type="text" className="input w-full" name='quantity' placeholder="Enter Coffee Quantity" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Supplier</label>
                        <input defaultValue={data.supplier} type="text" className="input w-full" name='supplier' placeholder="Enter Coffee Supplier" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Taste</label>
                        <input defaultValue={data.taste} type="text" className="input w-full" name='taste' placeholder="Enter Coffee Taste" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Category</label>
                        <input defaultValue={data.category} type="text" className="input w-full" name='category' placeholder="Enter coffee category" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Details</label>
                        <input defaultValue={data.details} type="text" className="input w-full" name='details' placeholder="Enter Coffee details" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Price</label>
                        <input defaultValue={data.price} type="text" className="input w-full" name='price' placeholder="Enter Coffee Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Photo URL</label>
                        <input defaultValue={data.photoUrl} type="text" className="input w-full" name='photoUrl' placeholder="Enter Photo URL" />
                    </fieldset>
                </div>

                <input type="submit" value="Update Coffee" className='btn btn-block bg-amber-600 text-white ' />
            </form>
        </div>
    );
};

export default UpdateCoffee;