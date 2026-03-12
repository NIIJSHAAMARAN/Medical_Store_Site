// import axios from "axios";
// import { useDispatch, useSelector } from "react-redux";
// import { NavLink, useNavigate } from "react-router-dom";
// import { removeUser } from "../store/authSlice";

// function Navbar() {

//     const user = useSelector(store => store.auth.user);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     function logout(){
//         if(user){
//             axios.post(
//                 "https://demo-blog.mashupstack.com/api/logout",
//                 {},
//                 {
//                     headers:{ Authorization: "Bearer " + user.token }
//                 }
//             );
//             dispatch(removeUser());
//             navigate("/");
//         }
//     }

//     const navStyle = {
//         background: "linear-gradient(90deg,#141e30,#243b55)",
//         boxShadow: "0 2px 8px rgba(0,0,0,0.4)"
//     };

//     return (
//         <div className="container-fluid">
//         <nav className="navbar navbar-expand-lg navbar-dark" style={navStyle}>
//             <div className="container">
//                 {user ?(
//                 <h4 className="navbar-brand fw-bold">{user.email}</h4>):(<h4 className="navbar-brand fw-bold">HomePage</h4>)}

//                 <button className="navbar-toggler" type="button"
//                     data-bs-toggle="collapse"
//                     data-bs-target="#navbarNav">
//                     <span className="navbar-toggler-icon"></span>
//                 </button>

//                 <div className="collapse navbar-collapse" id="navbarNav">
//                     <ul className="navbar-nav ms-auto">
//                      {user?(
//                         <li className="nav-item">
//                             <NavLink to="/home" className={({isActive}) =>
//                                 "nav-link " + (isActive ? "active fw-bold" : "")
//                             }>
//                                 Home
//                             </NavLink>
//                         </li>):null}
//                         {/* {user ? (
//                         <li className="nav-item">
//                             <NavLink to="/blog/posts/create" className={({isActive}) =>
//                                 "nav-link " + (isActive ? "active fw-bold" : "")
//                             }>
//                                 Add Medicine
//                             </NavLink>
//                         </li>):null} */}

//                         {!user ?(
//                         <li className="nav-item">
//                             <NavLink to="/register" className={({isActive}) =>
//                                 "nav-link " + (isActive ? "active fw-bold" : "")
//                             }>
//                                 Register
//                             </NavLink>
//                         </li>):null
//                         }
//                         {user ? (
//                             <li className="nav-item">
//                                 <button
//                                     onClick={logout}
//                                     className="btn btn-danger ms-3 px-3">
//                                     Logout
//                                 </button>
//                             </li>
//                         ) : (
//                             <li className="nav-item">
//                                 <NavLink to="/login" className={({isActive}) =>
//                                     "nav-link " + (isActive ? "active fw-bold" : "")
//                                 }>
//                                     Login
//                                 </NavLink>
//                             </li>
//                         )}

//                     </ul>
//                 </div>

//             </div>
//         </nav>
//         </div>
//     );
// }

// export default Navbar;
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { removeUser } from "../store/authSlice";

function Navbar() {
  const user = useSelector(store => store.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function logout() {
    // ✅ No API call needed — just clear Redux and navigate
    dispatch(removeUser());
    navigate("/");
  }

  const navStyle = {
    background: "linear-gradient(90deg,#141e30,#243b55)",
    boxShadow: "0 2px 8px rgba(0,0,0,0.4)"
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={navStyle}>
      <div className="container">
        {user ? (
          <h4 className="navbar-brand fw-bold">{user.email}</h4>
        ) : (
          <h4 className="navbar-brand fw-bold">Medical Store</h4>
        )}

        <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            {user ? (
              <li className="nav-item">
                <NavLink to="/home" className={({ isActive }) =>
                  "nav-link " + (isActive ? "active fw-bold" : "")
                }>
                  Home
                </NavLink>
              </li>
            ) : null}

            {/* {user ? (
              <li className="nav-item">
                <NavLink to="/medicines" className={({ isActive }) =>
                  "nav-link " + (isActive ? "active fw-bold" : "")
                }>
                  Medicines
                </NavLink>
              </li>
            ) : null} */}

            {!user ? (
              <li className="nav-item">
                <NavLink to="/register" className={({ isActive }) =>
                  "nav-link " + (isActive ? "active fw-bold" : "")
                }>
                  Register
                </NavLink>
              </li>
            ) : null}

            {user ? (
              <li className="nav-item">
                <button
                  onClick={logout}
                  className="btn btn-danger ms-3 px-3">
                  Logout
                </button>
              </li>
            ) : (
              <li className="nav-item">
                <NavLink to="/login" className={({ isActive }) =>
                  "nav-link " + (isActive ? "active fw-bold" : "")
                }>
                  Login
                </NavLink>
              </li>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;