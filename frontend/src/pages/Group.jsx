import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../utils/api";

function Group() {

    const { id } = useParams();

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [expenses, setExpenses] = useState([]);
    const [balances, setBalances] = useState({});
    const [email, setEmail] = useState("");
    const [settleAmount, setSettleAmount] = useState("");
    const [toUserId, setToUserId] = useState("");
    const [members, setMembers] = useState([]);
    const [groupData, setGroupData] = useState(null);

    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    const currentUserId =
        localStorage.getItem("userId");

    const fetchExpenses = async () => {

        try {

            const res = await API.get(

                `/expenses/${id}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setExpenses(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    const fetchBalances = async () => {

        try {

            const res = await API.get(

                `/expenses/balances/${id}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setBalances(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    const fetchGroup = async () => {

        try {

            const res = await API.get(

                `/groups/${id}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setMembers(res.data.members);
            setGroupData(res.data);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        const loadGroupData = async () => {
            try {
                const [expensesRes, balancesRes, groupRes] = await Promise.all([
                    API.get(`/expenses/${id}`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                    API.get(`/expenses/balances/${id}`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                    API.get(`/groups/${id}`, {
                        headers: { Authorization: `Bearer ${token}` },
                    }),
                ]);

                setExpenses(expensesRes.data);
                setBalances(balancesRes.data);
                setMembers(groupRes.data.members);
                setGroupData(groupRes.data);
            } catch (error) {
                console.log(error);
            }
        };

        loadGroupData();

    }, [id, token]);

    const totalExpenses =
        expenses.reduce(

            (acc, expense) =>

                acc + Number(expense.amount),

            0
        );

    const currentUserBalance =
        balances[currentUserId]?.balance || 0;

    const addExpense = async () => {

        try {

            await API.post(

                "/expenses/add",

                {
                    title,
                    amount,
                    groupId: id
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setTitle("");
            setAmount("");

            fetchExpenses();
            fetchBalances();

        } catch (error) {

            console.log(error);
        }
    };

    const addMember = async () => {

        try {

            await API.post(

                "/groups/add-member",

                {
                    groupId: id,
                    email
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setEmail("");

            fetchGroup();

        } catch (error) {

            console.log(error);
        }
    };

    const settlePayment = async () => {

        try {

            await API.post(

                "/expenses/settle",

                {
                    fromUserId:
                        currentUserId,

                    toUserId,

                    amount: settleAmount,

                    groupId: id
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setSettleAmount("");
            setToUserId("");

            fetchBalances();

        } catch (error) {

            console.log(error);
        }
    };

    const deleteGroup = async () => {
        if (!window.confirm("Delete this group? This cannot be undone.")) {
            return;
        }

        try {
            await API.delete(`/groups/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            navigate("/dashboard");
        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Failed to delete group");
        }
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-50 to-indigo-100">

            <Navbar />

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">

                <div className="mb-10 rounded-[2rem] bg-white/90 border border-slate-200 p-10 shadow-2xl">

                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                                {groupData?.name || "Group Dashboard"}
                            </h1>
                            <p className="text-gray-500 mt-3 text-lg">
                                Manage shared expenses, balances and settlements.
                            </p>
                        </div>
                        {groupData?.createdBy === currentUserId && (
                            <button
                                onClick={deleteGroup}
                                className="self-start rounded-3xl bg-red-600 px-6 py-3 text-white font-semibold transition hover:bg-red-700"
                                type="button"
                            >
                                Delete Group
                            </button>
                        )}
                    </div>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                    <div className="bg-blue-600 text-white p-7 rounded-3xl shadow-lg min-h-[170px] flex flex-col justify-between">
                        <p className="text-lg font-medium">Total Expenses</p>
                        <h2 className="text-4xl font-bold">₹ {totalExpenses.toFixed(2)}</h2>
                    </div>

                    <div className="bg-green-600 text-white p-7 rounded-3xl shadow-lg min-h-[170px] flex flex-col justify-between">
                        <p className="text-lg font-medium">Members</p>
                        <h2 className="text-4xl font-bold">{members.length}</h2>
                    </div>

                    <div className="bg-purple-600 text-white p-7 rounded-3xl shadow-lg min-h-[170px] flex flex-col justify-between">
                        <p className="text-lg font-medium">{currentUserBalance >= 0 ? "You Are Owed" : "You Owe"}</p>
                        <h2 className="text-4xl font-bold">₹ {Math.abs(currentUserBalance).toFixed(2)}</h2>
                    </div>

                </div>

                <div className="grid lg:grid-cols-3 gap-10">

                    <div className="lg:col-span-2 flex flex-col gap-10">

                        <div className="bg-white rounded-3xl shadow-md p-7 border border-gray-100">
                            <h2 className="text-3xl font-bold mb-6 text-gray-800">Add Expense</h2>
                            <div className="grid gap-4 md:grid-cols-3">
                                <input
                                    type="text"
                                    placeholder="Expense title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="border border-gray-300 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                />
                                <input
                                    type="number"
                                    placeholder="Amount"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="border border-gray-300 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                                />
                                <button
                                    onClick={addExpense}
                                    className="bg-blue-600 hover:bg-blue-700 transition-all duration-200 text-white rounded-3xl px-7 py-4 font-semibold text-lg shadow-lg hover:scale-[1.02]"
                                >
                                    Add Expense
                                </button>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl shadow-md p-7 border border-gray-100">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-3xl font-bold text-gray-800">Recent Expenses</h2>
                                <span className="text-sm text-slate-500">{expenses.length} items</span>
                            </div>
                            <div className="space-y-4">
                                {expenses.length === 0 ? (
                                    <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                        No expenses yet. Add one to start splitting.
                                    </div>
                                ) : (
                                    expenses.map((expense) => (
                                        <div
                                            key={expense._id}
                                            className="border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 bg-gray-50"
                                        >
                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                                <div>
                                                    <h3 className="text-2xl font-semibold text-gray-800">{expense.title}</h3>
                                                    <p className="text-gray-500 mt-2 text-base">Paid by {expense.paidBy?.name || "Unknown"}</p>
                                                </div>
                                                <div className="text-3xl font-bold text-blue-600">₹ {Number(expense.amount).toFixed(2)}</div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                    </div>

                    <div className="flex flex-col gap-8">

                        <div className="bg-white rounded-3xl shadow-md p-7 border border-gray-100">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-3xl font-bold text-gray-800">Members</h2>
                                <span className="text-sm text-slate-500">{members.length} joined</span>
                            </div>
                            <div className="space-y-4">
                                {members.length === 0 ? (
                                    <div className="rounded-3xl border border-dashed border-slate-300 p-5 text-center text-slate-500">
                                        No members yet.
                                    </div>
                                ) : (
                                    members.map((member) => (
                                        <div
                                            key={member._id}
                                            className="bg-gray-50 p-5 rounded-2xl border border-gray-200 hover:shadow-sm transition"
                                        >
                                            <p className="font-semibold text-lg text-gray-800">{member.name}</p>
                                            <p className="text-gray-500 text-sm mt-1">{member.email}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 mt-6">
                                <input
                                    type="email"
                                    placeholder="Add member email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="border border-gray-300 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
                                />
                                <button
                                    onClick={addMember}
                                    className="bg-green-600 hover:bg-green-700 transition-all duration-200 text-white px-7 py-4 rounded-3xl font-semibold shadow-lg hover:scale-[1.02] w-full sm:w-auto"
                                >
                                    Add Member
                                </button>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl shadow-md p-7 border border-gray-100">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-3xl font-bold text-gray-800">Balances</h2>
                                <span className="text-sm text-slate-500">Updated live</span>
                            </div>
                            <div className="space-y-4">
                                {Object.entries(balances).length === 0 ? (
                                    <div className="rounded-3xl border border-dashed border-slate-300 p-5 text-center text-slate-500">
                                        Balances will appear once expenses are added.
                                    </div>
                                ) : (
                                    Object.entries(balances).map(([id, data]) => (
                                        <div
                                            key={id}
                                            className="border border-gray-200 p-5 rounded-2xl bg-gray-50"
                                        >
                                            <p className="font-semibold text-lg text-gray-700">
                                                {data.balance >= 0 ? `${data.name} is owed` : `${data.name} owes`}
                                            </p>
                                            <p className="text-2xl font-bold mt-2 text-gray-900">₹ {Math.abs(data.balance).toFixed(2)}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl shadow-md p-7 border border-gray-100">
                            <h2 className="text-3xl font-bold mb-6 text-gray-800">Settle Payment</h2>
                            <div className="flex flex-col gap-4">
                                <select
                                    value={toUserId}
                                    onChange={(e) => setToUserId(e.target.value)}
                                    className="border border-gray-300 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                                >
                                    <option value="">Select Member</option>
                                    {members.map((member) => (
                                        <option key={member._id} value={member._id}>
                                            {member.name}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="number"
                                    placeholder="Amount"
                                    value={settleAmount}
                                    onChange={(e) => setSettleAmount(e.target.value)}
                                    className="border border-gray-300 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg"
                                />
                                <button
                                    onClick={settlePayment}
                                    className="bg-purple-600 hover:bg-purple-700 transition-all duration-200 text-white py-4 rounded-2xl font-semibold text-lg shadow-md hover:scale-[1.02]"
                                >
                                    Settle Payment
                                </button>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Group;
