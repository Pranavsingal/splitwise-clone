import Navbar from "../components/Navbar";

import { useEffect, useState } from "react";

import API from "../utils/api";

import { Link } from "react-router-dom";

function Dashboard() {

    const [groupName, setGroupName] =
        useState("");

    const [groups, setGroups] =
        useState([]);

    const token =
        localStorage.getItem("token");

    const fetchGroups = async () => {

        try {

            const res = await API.get(

                "/groups",

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setGroups(res.data);

        } catch (error) {

            console.log(
                error.response?.data || error.message
            );
        }
    };

    useEffect(() => {

        fetchGroups();

    }, []);

    const createGroup = async () => {

        try {

            const res = await API.post(

                "/groups/create",

                {
                    name: groupName
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            console.log(res.data);

            alert("Group Created");

            fetchGroups();

            setGroupName("");

        } catch (error) {

            console.log(
                error.response?.data || error.message
            );
        }
    };

    return (

        <div className="min-h-screen bg-slate-50">

            <Navbar />

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">

                <section className="rounded-[2rem] bg-white border border-slate-200 shadow-2xl p-10 mb-10">

                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                        <div>

                            <p className="text-sm uppercase tracking-[0.25em] text-blue-600">
                                Welcome Back
                            </p>

                            <h1 className="mt-3 text-4xl font-extrabold text-slate-900">
                                Manage your groups
                            </h1>

                            <p className="mt-3 text-slate-600 max-w-2xl">
                                Create groups, invite friends, and track shared expenses in one place.
                            </p>

                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">

                            <input
                                type="text"
                                placeholder="New group name"
                                value={groupName}
                                onChange={(e) =>
                                    setGroupName(
                                        e.target.value
                                    )
                                }
                                className="flex-1 min-w-0 w-full sm:w-[260px] border border-slate-300 p-4 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                            />

                            <button
                                onClick={createGroup}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-3xl font-semibold transition shadow-lg transform hover:-translate-y-1"
                            >
                                Create Group
                            </button>

                        </div>

                    </div>

                </section>

                <section className="grid gap-6">

                    <div className="flex items-center justify-between">

                        <div>
                            <h2 className="text-3xl font-bold text-slate-900">
                                Your Groups
                            </h2>
                            <p className="mt-2 text-slate-500">
                                Click a group to view expenses and balances.
                            </p>
                        </div>

                        <span className="text-sm text-slate-500">
                            {groups.length} groups
                        </span>

                    </div>

                    {groups.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
                            No groups yet. Create one to get started.
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2">
                            {groups.map((group) => (
                                <Link
                                    key={group._id}
                                    to={`/group/${group._id}`}
                                    className="block rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                                >
                                    <h3 className="text-2xl font-semibold text-slate-900">
                                        {group.name}
                                    </h3>
                                    <p className="mt-3 text-slate-500">
                                        View expenses, balances, and members for this group.
                                    </p>
                                </Link>
                            ))}
                        </div>
                    )}

                </section>

            </main>

        </div>
    );
}

export default Dashboard;
