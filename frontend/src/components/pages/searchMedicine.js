
// import { useEffect, useState } from "react";
// import Navbar from "../Navbar";
// import MedicineTable from "./listMedicine";

// function ListMedicines() {
//   const [allMedicines, setAllMedicines] = useState([]);
//   const [filteredMedicines, setFilteredMedicines] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [page, setPage] = useState(1);
//   const [hasSearched, setHasSearched] = useState(false);

//   useEffect(() => {
//     const stored = JSON.parse(localStorage.getItem("medicines")) || [];
//     setAllMedicines(stored);
//   }, []);

//   const handleDelete = (id) => {
//     const updated = allMedicines.filter((m) => m.id !== id);
//     setAllMedicines(updated);
//     setFilteredMedicines((prev) => prev.filter((m) => m.id !== id));
//     localStorage.setItem("medicines", JSON.stringify(updated));
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();

//     if (!searchTerm.trim()) {
//       setHasSearched(false);
//       setFilteredMedicines([]);
//       setPage(1);
//       return;
//     }

//     const result = allMedicines.filter(
//       (med) =>
//         med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         String(med.stock).toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     setFilteredMedicines(result);
//     setHasSearched(true);
//     setPage(1);
//   };

//   const handleClear = () => {
//     setSearchTerm("");
//     setFilteredMedicines([]);
//     setHasSearched(false);
//     setPage(1);
//   };

//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);

//     if (!value.trim()) {
//       setFilteredMedicines([]);
//       setHasSearched(false);
//       setPage(1);
//     }
//   };

//   return (
//     <div>


//       <div className="container mt-4">
//         <h4 className="mb-3">Medicine List</h4>

//         <form onSubmit={handleSearch} className="row mb-3">
//           <div className="col-md-7">
//             <input
//               type="text"
//               className="form-control"
//               placeholder="Enter medicine name or stock..."
//               value={searchTerm}
//               onChange={handleInputChange}
//             />
//           </div>

//           <div className="col-md-3">
//             <button className="btn btn-success w-100" type="submit">
//               Search
//             </button>
//           </div>

//           {searchTerm && (
//             <div className="col-md-2">
//               <button
//                 type="button"
//                 className="btn btn-outline-secondary w-100"
//                 onClick={handleClear}
//               >
//                 Clear
//               </button>
//             </div>
//           )}
//         </form>

//         {/* Initial state — before any search */}
//         {!hasSearched && (
//           <div className="text-center mt-5 text-muted">
//             {/* <img
//               src="https://cdn-icons-png.flaticon.com/512/949/949878.png"
//               alt="search"
//               style={{ width: "80px", opacity: 0.3 }}
//             /> */}
//             <p className="mt-3">Search for a medicine to see results</p>
//           </div>
//         )}

//         {/* Searched but nothing found */}
//         {hasSearched && filteredMedicines.length === 0 && (
//           <div className="text-center mt-5">
//             {/* <img
//               src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png"
//               alt="not found"
//               style={{ width: "100px", opacity: 0.4 }}
//             /> */}
//             <h5 className="text-danger mt-3">
//               No medicine found for "{searchTerm}"
//             </h5>
//             <p className="text-muted">Try a different name or stock value</p>
//             <button
//               className="btn btn-outline-primary btn-sm"
//               onClick={handleClear}
//             >
//               Reset Search
//             </button>
//           </div>
//         )}

//         {/* Searched and results found */}
//         {hasSearched && filteredMedicines.length > 0 && (
//           <>
//             <p className="text-muted small">
//               Showing {filteredMedicines.length} of {allMedicines.length} medicines
//             </p>
//             <MedicineTable
//               medicines={filteredMedicines}
//               onDelete={handleDelete}
//               page={page}
//               setPage={setPage}
//             />
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ListMedicines;
import { useState } from "react";
import Navbar from "../Navbar";
import MedicineTable from "./listMedicine";
import { getMedicines, deleteMedicine } from "../../services/api"; // ✅ API

function ListMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) {
      setHasSearched(false);
      setMedicines([]);
      return;
    }

    try {
      setLoading(true);
      const res = await getMedicines({ search: searchTerm, page: 1, limit: 3 }); // ✅ API
      setMedicines(res.data.medicines);
      setTotalPages(res.data.totalPages);
      setHasSearched(true);
      setPage(1);
    } catch (err) {
      setError("Failed to search medicines");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMedicine(id); // ✅ API
      setMedicines((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      alert("Failed to delete medicine");
    }
  };

  const handleClear = () => {
    setSearchTerm("");
    setMedicines([]);
    setHasSearched(false);
    setPage(1);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (!value.trim()) {
      setMedicines([]);
      setHasSearched(false);
      setPage(1);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h4 className="mb-3">Medicine List</h4>

        <form onSubmit={handleSearch} className="row mb-3">
          <div className="col-md-7">
            <input
              type="text"
              className="form-control"
              placeholder="Enter medicine name..."
              value={searchTerm}
              onChange={handleInputChange}
            />
          </div>

          <div className="col-md-3">
            <button className="btn btn-success w-100" type="submit">
              {loading ? "Searching..." : "Search"}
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

        {!hasSearched && (
          <div className="text-center mt-5 text-muted">
            <p>Search for a medicine to see results</p>
          </div>
        )}

        {hasSearched && medicines.length === 0 && (
          <div className="text-center mt-5">
            <h5 className="text-danger">No medicine found for "{searchTerm}"</h5>
            <p className="text-muted">Try a different name</p>
            <button className="btn btn-outline-primary btn-sm" onClick={handleClear}>
              Reset Search
            </button>
          </div>
        )}

        {hasSearched && medicines.length > 0 && (
          <>
            <p className="text-muted small">
              Showing {medicines.length} result(s) for "{searchTerm}"
            </p>
            <MedicineTable
              medicines={medicines}
              onDelete={handleDelete}
              page={page}
              setPage={setPage}
              totalPages={totalPages} // ✅ from API
            />
          </>
        )}
      </div>
    </div>
  );
}

export default ListMedicines;