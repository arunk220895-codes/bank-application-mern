import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getToken } from "./Token";

function CreateAccount() {
  const [accountType, setAccountType] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const getAuthHeader = () => ({
    Authorization: `Bearer ${getToken()}`,
  });

  const handleCreate = async () => {
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:4000/api/accounts/createAccount",
        { accountType },
        {
          headers: getAuthHeader(),
        },
      );

      navigate("/dashboard");
      setError("");
    } catch (err) {
      setError(err.response?.data?.msg || "Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        <select
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
          className="w-full p-3 border rounded-lg mb-6"
        >
          <option value="" disabled>
            Select Account
          </option>
          <option value="saving">Savings Account</option>
          <option value="current">Current Account</option>
          <option value="credit">Credit Account</option>
        </select>

        <button
          onClick={handleCreate}
          disabled={loading}
          className={`w-full  text-white py-3 rounded-lg 
            ${
              accountType
                ? "bg-blue-600 hover:bg-blue-700 transition"
                : "bg-gray-400 cursor-not-allowed"
            }
            `}
        >
          {loading ? "Creating..." : "Create Account"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}

export default CreateAccount;
