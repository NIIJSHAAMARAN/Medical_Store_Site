// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import Navbar from "../Navbar";
// function EditMedicine() {
//   const { medId } = useParams();
//   const navigate = useNavigate();

//   const [name, setName] = useState("");
//   const [stock, setStock] = useState("");

//   // ✅ Load medicine from localStorage
//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("medicines")) || [];
//     const med = stored.find((m) => m.id === Number(medId));

//     if (med) {
//       setName(med.name);
//       setStock(med.stock);
//     }
//   }, [medId]);

//   // ✅ Update localStorage
//   const updateMedicine = () => {
//     const stored = JSON.parse(localStorage.getItem("medicines")) || [];

//     const updated = stored.map((m) =>
//       m.id === Number(medId)
//         ? { ...m, name: name, stock: stock }
//         : m
//     );

//     localStorage.setItem("medicines", JSON.stringify(updated));

//     alert("Medicine updated successfully");
//     navigate("/home"); // change if your list route differs
//   };

//   return (
//     <div>
//     <Navbar/>
//       <div className="container">
//         <div className="row">
//           <div className="col-6 offset-3">
//             <h3 className="text-center mb-3">Edit Medicine</h3>

//             <input
//               className="form-control mb-2"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Medicine Name"
//             />

//             <input
//               className="form-control mb-2"
//               value={stock}
//               onChange={(e) => setStock(e.target.value)}
//               placeholder="Stock"
//             />

//             <button className="btn btn-success w-100" onClick={updateMedicine}>
//               Update Medicine
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default EditMedicine;
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import { getMedicineById, updateMedicine } from "../../services/api"; // ✅ import API

function EditMedicine() {
  const { medId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  // ✅ Load medicine from API using _id
  useEffect(() => {
    const loadMedicine = async () => {
      try {
        setFetching(true);
        const res = await getMedicineById(medId); // ✅ API call
        setName(res.data.medicine.name);
        setStock(res.data.medicine.stock);
      } catch (err) {
        setError("Failed to load medicine");
      } finally {
        setFetching(false);
      }
    };

    loadMedicine();
  }, [medId]);

  // ✅ Update medicine via API
  const handleUpdate = async () => {
    if (!name || !stock) {
      setError("Both fields are required");
      return;
    }

    try {
      setLoading(true);
      await updateMedicine(medId, { name, stock }); // ✅ API call
      alert("Medicine updated successfully");
      navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update medicine");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Show loading while fetching medicine
  if (fetching) {
    return (
      <div>
        <Navbar />
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-2">Loading medicine...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="row">
          <div className="col-6 offset-3">
            <h3 className="text-center mb-3">Edit Medicine</h3>

            {/* ✅ Error message */}
            {error && (
              <div className="alert alert-danger">{error}</div>
            )}

            <input
              className="form-control mb-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Medicine Name"
            />

            <input
              className="form-control mb-2"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              placeholder="Stock"
              type="number" // ✅ stock is a number
            />

            <button
              className="btn btn-success w-100"
              onClick={handleUpdate}
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Medicine"} {/* ✅ loading state */}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditMedicine;