import React, { useContext } from 'react';
import { RingLoader } from 'react-spinners';
import { AuthContext } from '../../public/context/AuthContext';
import Swal from 'sweetalert2';
const SignUp = () => {

    const userInfo = useContext(AuthContext)
    console.log(userInfo)
    const { createUser } = userInfo
    const handleCreateUser = (e) => {
        e.preventDefault()
        const form = e.target
        const formData = new FormData(form)
        const { email, password, ...user } = Object.fromEntries(formData.entries())
        // const email = formData.get('email')
        // const password = formData.get('password')
        console.log(email, password, user)
        const userProfile = { ...user, password }
        // create user in the firebase
        createUser(email, password)
            .then((result) => {


                // send user Profile in my MongoDB
                fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(userProfile)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.insertedId) {
                            Swal.fire({
                                position: "top-end",
                                icon: "success",
                                title: "Your work has been saved",
                                showConfirmButton: false,
                                timer: 1500
                            });
                        }
                        console.log('After Added Profile in DB', data)
                    })
                console.log(result)

            }).catch((error) => {
                const errorMessage = error.message;
                console.log(errorMessage)
            })
    }

    return (
        <div className="card bg-base-100 mx-auto max-w-sm shadow-2xl">
            <div className="flex justify-center mt-4">
                <RingLoader />
            </div>
            <h3 className='my-2'>SignUp now</h3>
            <div className="card-body">
                <form onSubmit={handleCreateUser} className="fieldset">
                    <label className="label">Name</label>
                    <input name='name' type="text" className="input" placeholder="Name" />
                    <label className="label">Email</label>
                    <input name='email' type="email" className="input" placeholder="Email" />
                    <label className="label">Address</label>
                    <input name='address' type="text" className="input" placeholder="Address" />
                    <label className="label">Phone</label>
                    <input name='phone' type="text" className="input" placeholder="Phone" />
                    <label className="label">Photo</label>
                    <input name='photo' type="text" className="input" placeholder="PhotoURL" />
                    <label className="label">Password</label>
                    <input name='password' type="password" className="input" placeholder="Password" />
                    <button className="btn btn-neutral mt-4">Sign Up</button>
                </form>
            </div>
        </div>
    );
};

export default SignUp;