import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { getToken } from "./Token";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [accounts, setAccount] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const getAccountType = (accountId) => {
    const acc = accounts.find((a) => a._id === accountId);
    return acc ? acc.accountType : "Unknown";
  };

  const getAuthHeader = () => ({
    Authorization: `Bearer ${getToken()}`,
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleFetch = useCallback(async () => {
    try {
      setLoading(true);

      const [accountres, transres] = await Promise.all([
        axios.get("http://localhost:4000/api/accounts/fetchAccountDetail", {
          headers: getAuthHeader(),
        }),
        axios.get("http://localhost:4000/api/transaction/fetchTransaction", {
          headers: getAuthHeader(),
        }),
      ]);

      setAccount(accountres.data);
      setTransactions(transres.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        console.log(err);
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (!getToken()) {
      navigate("/login");
      return;
    }

    handleFetch();
  }, [navigate, handleFetch]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 flex justify-between items-center">
        <h1 className="text-xl font-bold">🏦 AK Bank Dashboard</h1>

        <button
          onClick={handleLogout}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Logout
        </button>
      </div>

      {/* CONTENT WRAPPER */}
      <div className="flex-grow p-6 max-w-6xl mx-auto w-full">
        {/* Accounts Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Accounts</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {accounts.length === 0 ? (
            <div className="text-center text-gray-500 mt-4 col-span-full">
              <p className="mb-5">No accounts details found.</p>
              <p className="text-sm">
                Create your first account to start tracking money
              </p>
            </div>
          ) : (
            accounts.map((a) => (
              <div
                key={a._id}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <p className="text-gray-500 text-sm">Account Type</p>
                <h3 className="text-xl font-bold capitalize mb-2">
                  {a.accountType}
                </h3>

                <p className="text-gray-500 text-sm">Balance</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹ {a.balance}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="text-center mb-10">
          <button
            onClick={() => navigate("/create-account")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            {accounts.length === 0 ? "Create Account" : "Add Account"}
          </button>
        </div>

        {/* Transactions Section */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Transactions</h2>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {transactions.length === 0 ? (
            <div className="text-center text-gray-500 mt-4 col-span-full">
              <p className="mb-5">No Transaction details found.</p>
              <p className="text-sm">Click below to begin transaction</p>
            </div>
          ) : (
            transactions.map((t, index) => (
              <div
                key={t._id}
                className={`flex justify-between items-center p-4 border-b ${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                }`}
              >
                <div>
                  <p className="font-semibold">{getAccountType(t.accountId)}</p>
                  <p className="font-semibold">{t.description}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(t.updatedAt).toLocaleDateString()} • {t.category}
                  </p>
                </div>

                <div
                  className={`font-bold ${
                    t.type === "income" ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"} ₹{t.amount}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="text-center mb-10">
          <button
            onClick={() => navigate("/create-transaction")}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            {transactions.length === 0
              ? "Begin Transaction"
              : "Add Transaction"}
          </button>
        </div>
      </div>

      {/* FOOTER (FULL WIDTH) */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6 text-center">
        © {new Date().getFullYear()} AK Bank
      </div>
    </div>
  );
}

export default Dashboard;
