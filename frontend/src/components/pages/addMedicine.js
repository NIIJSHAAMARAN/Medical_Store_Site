// import React,{ useState } from "react";

// function AddMedicine({ onAdd, count }) {
//   const [name, setName] = useState("");
//   const [stock, setStock] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (count >= 5) {
//       alert("You can only add 5 medicines");
//       return;
//     }

//     const newMedicine = {
//       id: Date.now(),
//       name,
//       stock,
//       time: new Date().toLocaleString(),
//     };

//     // ✅ 1. Get existing medicines from localStorage
//     const stored = JSON.parse(localStorage.getItem("medicines")) || [];

//     // ✅ 2. Add new medicine
//     const updated = [...stored, newMedicine];

//     // ✅ 3. Save back to localStorage
//     localStorage.setItem("medicines", JSON.stringify(updated));

//     // ✅ 4. Update UI in parent (HomePage)
//     if (onAdd) {
//       onAdd(newMedicine);
//     }

//     // reset inputs
//     setName("");
//     setStock("");
//   };

//   return (
//     <form onSubmit={handleSubmit} className="card p-3 mb-3">
//       <h5>Add Medicine</h5>

//       <input
//         className="form-control mb-2"
//         placeholder="Medicine name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         required
//       />

//       <input
//         className="form-control mb-2"
//         placeholder="Stock"
//         value={stock}
//         onChange={(e) => setStock(e.target.value)}
//         required
//       />

//       <button className="btn btn-primary">Add</button>
//     </form>
//   );
// }

// export default AddMedicine;
import { useState } from "react";
import { addMedicine } from "../../services/api";// ✅ import api

function AddMedicine({ onAdd, count }) {
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const res = await addMedicine({ name, stock }); // ✅ API call
      onAdd(res.data.medicine);                        // ✅ update parent state
      setName("");
      setStock("");
    } catch (err) {
      // ✅ shows the "max 5 medicines" error from backend
      setError(err.response?.data?.message || "Failed to add medicine");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-3">
      <h5>Add Medicine</h5>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      <input
        className="form-control mb-2"
        placeholder="Medicine name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        className="form-control mb-2"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
      />

      <button className="btn btn-primary" disabled={loading}>
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
}

export default AddMedicine;