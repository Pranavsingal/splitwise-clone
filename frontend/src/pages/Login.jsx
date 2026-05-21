import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [identifier, setIdentifier] =
        useState("");
    const [error, setError] =
        useState("");

    const submitHandler = async (
        e
    ) => {

        e.preventDefault();

        try {

            const { data } =
                await axios.post(

                    "http://localhost:5000/api/auth/login",

                    {
                        identifier
                    }
                );

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "userId",
                data._id
            );

            navigate("/dashboard");

        } catch (error) {

            console.log(error);
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-200 via-sky-100 to-indigo-100 flex items-center justify-center px-4 py-12">

            <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-[2rem] border border-slate-200 shadow-2xl p-10">

                <div className="text-center mb-8">

                    <h1 className="text-4xl font-extrabold text-slate-900">
                        Welcome
                    </h1>

                    <p className="mt-3 text-slate-500">
                        Login with your email or user ID to manage shared expenses.
                    </p>

                </div>

                <form
                    onSubmit={submitHandler}
                    className="flex flex-col gap-5"
                >

                    <label className="text-sm font-medium text-slate-700">
                        Email or User ID
                    </label>

                    <input
                        type="text"
                        placeholder="Enter your email or user ID"
                        value={identifier}
                        onChange={(e) =>
                            setIdentifier(
                                e.target.value
                            )
                        }
                        className="border border-slate-300 p-4 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                    />

                    {error && (
                        <p className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-3xl font-semibold transition"
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/register")}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-800 p-4 rounded-3xl font-semibold transition"
                    >
                        Register
                    </button>

                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                    New here? Click register to create an account.
                </p>

            </div>

        </div>
    );
}

export default Login;
