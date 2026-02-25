import React from 'react';
import Swal from 'sweetalert2';

const addCoffee = () => {
    const handleAddCoffee = (e) => {
        e.preventDefault()
        const form = e.target
        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries())
        console.log(newCoffee)

        // set database with coffee data using post(*C*RUD)
        fetch('http://localhost:3000/coffees', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    Swal.fire({
                        title: "Coffee Added Succesfully!",
                        icon: "success",
                        draggable: true
                    });
                }
                else {
                    Swal.fire({
                        icon: "error",
                        title: "Oops...",
                        text: "Something went wrong!",
                        footer: '<a href="#">Why do I have this issue?</a>'
                    });
                }
                console.log('After add coffee in my db', data)
            })
    }
    // const handleAddCoffee = (e) => {
    //     e.preventDefault()
    //     const form = e.target
    //     const name = form.name.value
    //     const Quantity = form.quantity.value
    //     const supplier = form.supplier.value
    //     const taste = form.taste.value
    //     const category = form.category.value
    //     const details = form.details.value
    //     const photoUrl = form.photoUrl.value
    //     console.log(name,Quantity,supplier,taste,category,details,photoUrl)
    // }
    return (
        <div>
            <div className=''>
                <h3 className='text-5xl font-bold'>Add New Coffee</h3>
                <p className='mt-4 w-2/3 mx-auto'>It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here.</p>
            </div>
            <form onSubmit={handleAddCoffee}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Name</label>
                        <input type="text" className="input w-full" name='name' placeholder="Enter Coffee Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Quantity</label>
                        <input type="text" className="input w-full" name='quantity' placeholder="Enter Coffee Quantity" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Supplier</label>
                        <input type="text" className="input w-full" name='supplier' placeholder="Enter Coffee Supplier" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Taste</label>
                        <input type="text" className="input w-full" name='taste' placeholder="Enter Coffee Taste" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Category</label>
                        <input type="text" className="input w-full" name='category' placeholder="Enter coffee category" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Details</label>
                        <input type="text" className="input w-full" name='details' placeholder="Enter Coffee details" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Price</label>
                        <input type="text" className="input w-full" name='price' placeholder="Enter Coffee Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">

                        <label className="label">Photo URL</label>
                        <input type="text" className="input w-full" name='photoUrl' placeholder="Enter Photo URL" />
                    </fieldset>
                </div>
                
                <input type="submit" value="Add Coffee" className='btn btn-block bg-amber-600 text-white ' />
            </form>
        </div>
    );
};

export default addCoffee;