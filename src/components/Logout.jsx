import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Logout({ onLogout, API_BASE_URL }) {
    const navigate = useNavigate();
    const handleLogout = async () => {
        try {
            const response = await axios.delete(`${API_BASE_URL}/auth/logout`, {
                withCredentials: true
            });
            onLogout();
            navigate("/");
        }
        catch(error) {
            console.log(error?.data?.message || error?.message);
        }
    }
    return (
        <>
            <button onClick={handleLogout}
                className="inline-flex items-center justify-center rounded-md bg-red-800 px-4 py-2 text-sm font-medium text-white"
            >
                Log out
            </button>
        </>
    );
}