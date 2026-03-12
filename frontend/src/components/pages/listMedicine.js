// import EditMedicine from "./editMedicine";
// import DeleteMedicine from "./deletemedicine";
// import { Link } from "react-router-dom";
// export default function MedicineTable({
//   medicines,
//   onDelete,
//   page,
//   setPage,
//   perPage = 3,
// }) {
//   const totalPages = Math.ceil(medicines.length / perPage);
//   const start = (page - 1) * perPage;
//   const shown = medicines.slice(start, start + perPage);

//   return (
//     <div className="card p-3">
//       {medicines.length === 0 ? (
//         <h5 className="text-center text-danger">
//           No matching posts found
//         </h5>
//       ) : (
//         <>
//       <table className="table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Stock</th>
//             <th>Added Time</th>
//             <th>Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {shown.map((m) => (
//             <tr key={m.id}>
//               <td>{m.name}</td>
//               <td>{m.stock}</td>
//               <td>{m.time}</td>
//               <td>
//            <Link to={`/edit/${m.id}`} className="btn btn-warning btn-sm">Edit</Link>
//           </td>
//               <td>
//                 <DeleteMedicine id={m.id} onDelete={onDelete} />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
// {/* PAGINATION */}
//           <div className="text-center">
//             {[...Array(totalPages)].map((_, i) => (
//               <button
//                 key={i}
//                 className="btn btn-outline-primary btn-sm me-1"
//                 onClick={() => setPage(i + 1)}
//               >
//                 {i + 1}
//               </button>
//             ))}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }
import { Link } from "react-router-dom";
import DeleteMedicine from "./deletemedicine";

export default function MedicineTable({
  medicines,
  onDelete,
  page,
  setPage,
  totalPages, // ✅ receive from API response
}) {
  return (
    <div className="card p-3">
      {medicines.length === 0 ? (
        <h5 className="text-center text-danger">No medicines found</h5>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Stock</th>
                <th>Added Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((m) => (
                <tr key={m._id}> {/* ✅ _id not id */}
                  <td>{m.name}</td>
                  <td>{m.stock}</td>
                  <td>{new Date(m.createdAt).toLocaleString()}</td> {/* ✅ createdAt not time */}
                  <td>
                    <Link
                      to={`/edit/${m._id}`} // ✅ _id not id
                      className="btn btn-warning btn-sm me-2"
                    >
                      Edit
                    </Link>
                    <DeleteMedicine id={m._id} onDelete={onDelete} /> {/* ✅ _id not id */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ✅ Pagination using totalPages from API */}
          <div className="text-center">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={`btn btn-sm me-1 ${page === i + 1 ? "btn-primary" : "btn-outline-primary"}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}