import { useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../utils/api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] =
        useState({

            name: "",
            email: "",
            userId: ""
        });
    const [error, setError] =
        useState("");

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await API.post(

                "/auth/register",

                formData
            );

            console.log(res.data);

            alert("User Registered");
            navigate("/");

        } catch (error) {

            console.log(
                error.response?.data || error.message
            );
            setError(
                error.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-slate-200 to-sky-100 flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-[2rem] border border-slate-200 shadow-2xl p-10">

                <div className="text-center mb-8">

                    <h1 className="text-4xl font-extrabold text-slate-900">
                        Create Account
                    </h1>

                    <p className="mt-3 text-slate-500">
                        Register with your email and user ID to start splitting expenses.
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                >

                    <label className="text-sm font-medium text-slate-700">
                        Full Name
                    </label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        className="border border-slate-300 p-4 rounded-3xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                        onChange={handleChange}
                    />

                    <label className="text-sm font-medium text-slate-700">
                        Email Address
                    </label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        className="border border-slate-300 p-4 rounded-3xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                        onChange={handleChange}
                    />

                    <label className="text-sm font-medium text-slate-700">
                        User ID
                    </label>
                    <input
                        type="text"
                        name="userId"
                        placeholder="Choose a user ID"
                        className="border border-slate-300 p-4 rounded-3xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
                        onChange={handleChange}
                    />

                    {error && (
                        <p className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-3xl font-semibold transition"
                    >
                        Register
                    </button>

                </form>

                <div className="mt-6 text-center text-sm text-slate-600">

                    Already have an account?

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="ml-2 font-semibold text-blue-600 hover:text-blue-700"
                    >
                        Login
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Register;
