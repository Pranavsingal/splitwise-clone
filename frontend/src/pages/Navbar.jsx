import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("userId");

        navigate("/login");
    };

    return (

        <nav className="bg-white shadow-md border-b sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}

                <div>

                    <Link
                        to="/dashboard"
                        className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                    >
                        SplitPro
                    </Link>

                </div>

                {/* Navigation */}

                <div className="flex items-center gap-4">

                    <Link
                        to="/dashboard"
                        className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white font-medium shadow"
                    >
                        Dashboard
                    </Link>

                    <button
                        onClick={logout}
                        className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 transition text-white font-medium shadow"
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;