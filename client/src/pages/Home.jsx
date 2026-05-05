import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6">
        <h1 className="text-2xl font-bold">💳 AK Bank</h1>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 border rounded hover:bg-white hover:text-blue-600 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-200 transition"
          >
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-6 mt-16">
        <h2 className="text-5xl font-extrabold mb-4">
          Smart Banking for Everyone
        </h2>
        <p className="text-lg max-w-xl mb-6">
          Manage your money, track expenses, and make secure transactions — all
          in one place.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate("/login")}
            className="border px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition"
          >
            Login
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-6 px-10 mt-20 pb-16">
        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold mb-2">💰 Track Expenses</h3>
          <p>Monitor all your spending and stay within budget easily.</p>
        </div>

        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold mb-2">🔒 Secure Payments</h3>
          <p>Your transactions are protected with strong security.</p>
        </div>

        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold mb-2">📊 Insights</h3>
          <p>Get smart analytics and understand your financial habits.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center pb-6 text-sm opacity-80">
        © {new Date().getFullYear()} AK Bank
      </footer>
    </div>
  );
}

export default Home;
