import { useState } from "react";

// Demo purpose - plain text password
const ADMIN_PASSWORD = "admin1234";

export default function AdminLogin({ onSuccess, onCancel }) {
  const [pwd, setPwd] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (pwd === ADMIN_PASSWORD) {
        onSuccess();
      } else {
        setError("Invalid password");
      }
    } catch (err) {
      setError("Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="w-80 bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-lg font-semibold text-center mb-3">Admin Login</h2>
        <form onSubmit={submit}>
          <input
            className="w-full p-3 border border-gray-200 rounded-md mb-3"
            type="password"
            placeholder="Enter admin password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
          />
          {error && <div className="text-red-500 mb-2">{error}</div>}

          <div className="flex justify-center">
         
            <button
              type="submit"
              className="w-full px-6 py-2 my-2 bg-blue-600 text-white rounded-md"
              disabled={loading}
            >
              {loading ? "Checking..." : "Login"}
            </button>
          </div>
        </form>

        {/* <div className="mt-3 text-sm text-slate-500">
          Tip: replace the runtime password by setting <code className="bg-gray-100 px-1 rounded">PRECOMPUTED_HASH</code> to a
          bcrypt string and remove <code className="bg-gray-100 px-1 rounded">PLAINTEXT_PASSWORD</code>.
        </div> */}
      </div>
    </div>
  );
}
