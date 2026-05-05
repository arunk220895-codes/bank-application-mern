import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getToken } from "./Token";

function CreateTransaction() {
  const [accounts, setAccounts] = useState([]);

  const [accountId, setAccountId] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const getAuthHeader = () => ({
    Authorization: `Bearer ${getToken()}`,
  });

  // fetch accounts
  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/accounts/fetchAccountDetail",
          {
            headers: getAuthHeader(),
          },
        );

        setAccounts(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchAccounts();
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await axios.post(
        "http://localhost:4000/api/transaction/addTransaction",
        {
          accountId,
          type,
          amount: Number(amount),
          description,
          category,
        },
        {
          headers: getAuthHeader(),
        },
      );

      navigate("/dashboard");
      setError("");
    } catch (err) {
      setError(err.response?.data?.msg || "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">New Transaction</h2>

        {/* Account */}
        <select
          value={accountId}
          onChange={(e) => setAccountId(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        >
          <option value="" disabled>
            Select Account
          </option>
          {accounts.map((a) => (
            <option key={a._id} value={a._id}>
              {a.accountType} - ₹{a.balance}
            </option>
          ))}
        </select>

        {/* Type */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        >
          <option value="" disabled>
            Select Type
          </option>
          <option value="income">Income (Add Money)</option>
          <option value="expense">Expense (Withdraw)</option>
        </select>

        {/* Category */}

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        >
          <option value="" disabled>
            Select Category
          </option>
          <option value="food">Food</option>
          <option value="rent">Rent</option>
          <option value="salary">Salary</option>
          <option value="shopping">Shopping</option>
          <option value="other">Other</option>
        </select>

        {/* Amount */}
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />

        {/* Description */}
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-lg mb-6"
        />

        <button
          disabled={!accountId || !amount || !category || !type}
          onClick={handleSubmit}
          className={`w-full text-white py-3 rounded-lg ${
            accountId && amount && category && type
              ? "bg-green-600 hover:bg-green-700 transition"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? "Adding Transaction" : "Add Transaction"}
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}

export default CreateTransaction;
