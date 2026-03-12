// import Navbar from "../Navbar";
// import { useState,useEffect } from "react";
// import AddMedicine from "./addMedicine";
// import SearchMedicine from "./searchMedicine";
// import MedicineTable from "./listMedicine";
// import { getMedicines, addMedicine, deleteMedicine } from "../services/api";
// export default function HomePage() {
//   const [medicines, setMedicines] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//    useEffect(() => {
//   const stored = JSON.parse(localStorage.getItem("medicines")) || [];
//   setMedicines(stored);
// }, []);
//   const addMedicine = (med) => {
//     setMedicines([...medicines, med]);
//   };

//   const deleteMedicine = (id) => {
//   const updated = medicines.filter((m) => m.id !== id);
//   setMedicines(updated);
//   localStorage.setItem("medicines", JSON.stringify(updated)); 
// };

//   const filtered = medicines.filter((m) =>
//     m.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="container-fluid">
//       <Navbar/>
//       <AddMedicine onAdd={addMedicine} count={medicines.length} />

//       <SearchMedicine search={search} setSearch={setSearch} />

//       <MedicineTable
//   medicines={filtered}
//   onDelete={deleteMedicine}
//   page={page}
//   setPage={setPage}
// />
//     </div>
//   );
// }
// import Navbar from "../Navbar";
// import { useState, useEffect } from "react";
// import AddMedicine from "./addMedicine";
// import MedicineTable from "./listMedicine";
// import { getMedicines, deleteMedicine } from "../../services/api"; // ✅ import api functions

// export default function HomePage() {
//   const [medicines, setMedicines] = useState([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // ✅ Load medicines from API on mount and when page changes
//   useEffect(() => {
//     loadMedicines();
//   }, [page]);

//   const loadMedicines = async () => {
//     try {
//       setLoading(true);
//       const res = await getMedicines({ page, limit: 3 });
//       setMedicines(res.data.medicines);
//       setTotalPages(res.data.totalPages);
//     } catch (err) {
//       setError("Failed to load medicines");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Called by AddMedicine after successful API add
//   const handleAdd = (newMedicine) => {
//     setMedicines((prev) => [newMedicine, ...prev]);
//   };

//   // ✅ Delete from API then update state
//   const handleDelete = async (id) => {
//     try {
//       await deleteMedicine(id);
//       setMedicines((prev) => prev.filter((m) => m._id !== id)); // ✅ _id not id
//     } catch (err) {
//       alert("Failed to delete medicine");
//     }
//   };

//   return (
//     <div className="container-fluid">
//       <Navbar />

//       <div className="container mt-4">
//         {/* ✅ Add Medicine — passes handleAdd as callback */}
//         <AddMedicine onAdd={handleAdd} count={medicines.length} />

//         {/* ✅ Error message */}
//         {error && (
//           <div className="alert alert-danger">{error}</div>
//         )}

//         {/* ✅ Loading state */}
//         {loading ? (
//           <div className="text-center mt-4">
//             <div className="spinner-border text-primary" role="status" />
//             <p className="mt-2">Loading medicines...</p>
//           </div>
//         ) : (
//           <MedicineTable
//             medicines={medicines}
//             onDelete={handleDelete}
//             page={page}
//             setPage={setPage}
//             totalPages={totalPages} // ✅ pass totalPages from API
//           />
//         )}
//       </div>
//     </div>
//   );
// }


import Navbar from "../Navbar";
import { useState, useEffect } from "react";
import AddMedicine from "./addMedicine";
import MedicineTable from "./listMedicine";
import { getMedicines, deleteMedicine } from "../../services/api";

export default function HomePage() {
  const [medicines, setMedicines] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // ✅ search state
  const [hasSearched, setHasSearched] = useState(false); // ✅ track search

  useEffect(() => {
    loadMedicines();
  }, [page]);

  const loadMedicines = async (search = "") => {
    try {
      setLoading(true);
      const res = await getMedicines({ page, limit: 3, search });
      setMedicines(res.data.medicines);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      setError("Failed to load medicines");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = (newMedicine) => {
    setMedicines((prev) => [newMedicine, ...prev]);
  };

  const handleDelete = async (id) => {
    try {
      await deleteMedicine(id);
      setMedicines((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      alert("Failed to delete medicine");
    }
  };

  // ✅ Search handler
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setHasSearched(false);
      loadMedicines("");
      return;
    }
    setHasSearched(true);
    setPage(1);
    loadMedicines(searchTerm);
  };

  // ✅ Clear search
  const handleClear = () => {
    setSearchTerm("");
    setHasSearched(false);
    setPage(1);
    loadMedicines("");
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (!value.trim()) {
      setHasSearched(false);
      loadMedicines("");
    }
  };

  return (
    <div className="container-fluid">
      <Navbar />

      <div className="container mt-4">
        <AddMedicine onAdd={handleAdd} count={medicines.length} />

        {/* ✅ Search bar */}
        <form onSubmit={handleSearch} className="row mb-3">
          <div className="col-md-7">
            <input
              type="text"
              className="form-control"
              placeholder="Search medicine by name..."
              value={searchTerm}
              onChange={handleInputChange}
            />
          </div>

          <div className="col-md-3">
            <button className="btn btn-success w-100" type="submit">
              Search
            </button>
          </div>

          {searchTerm && (
            <div className="col-md-2">
              <button
                type="button"
                className="btn btn-outline-secondary w-100"
                onClick={handleClear}
              >
                Clear
              </button>
            </div>
          )}
        </form>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <div className="text-center mt-4">
            <div className="spinner-border text-primary" role="status" />
            <p className="mt-2">Loading medicines...</p>
          </div>
        ) : (
          <>
            {/* ✅ Before search — show full table */}
            {!hasSearched && (
              <MedicineTable
                medicines={medicines}
                onDelete={handleDelete}
                page={page}
                setPage={setPage}
                totalPages={totalPages}
              />
            )}

            {/* ✅ After search — no results */}
            {hasSearched && medicines.length === 0 && (
              <div className="text-center mt-5">
                <h5 className="text-danger">
                  No medicine found for "{searchTerm}"
                </h5>
                <button
                  className="btn btn-outline-primary btn-sm mt-2"
                  onClick={handleClear}
                >
                  Reset Search
                </button>
              </div>
            )}

            {/* ✅ After search — show results */}
            {hasSearched && medicines.length > 0 && (
              <>
                <p className="text-muted small">
                  Found {medicines.length} medicine(s) for "{searchTerm}"
                </p>
                <MedicineTable
                  medicines={medicines}
                  onDelete={handleDelete}
                  page={page}
                  setPage={setPage}
                  totalPages={totalPages}
                />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}