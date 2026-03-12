// import axios from "axios";
// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { setUser } from "../../store/authSlice";
// import {useNavigate} from "react-router-dom";
// import checkGuest from "./checkguest";
// import { loginUser } from "../../services/api";
// const res=await loginUser({emil,password});
// function Login() {
//     var [email, setEmail] = useState('');
//     var [password, setPassword] = useState('');
//     var [errorMessage, setErrorMessage] = useState('');
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     function attemptLogin() {
//         axios.post('https://demo-blog.mashupstack.com/api/login',{
//             email:email,
//             password:password
//         }).then(response=>{
//             setErrorMessage('')
//             var user = {
//                 email:email,
//                 token:response.data.token,
               
//             }
//             // dispatch(setUser(user));
//              dispatch(setUser({token: res.data.token, ...res.data.user}));
//             navigate("/home");
//         }).catch(error=>{
//             if(error.response.data.errors){
//                 setErrorMessage(Object.values(error.response.data.errors).join(''))
//             }else if(error.response.data.message){
//                 setErrorMessage(error.response.data.message)
//             }else{
//                 setErrorMessage('Failed to login user. Please contact admin')
//             }
//         })
//     }
//     return (<div>
//         <div className="container">
//             <div className="row">
//                 <div className="col-8 offset-2">
//                     <h1>Login</h1>
//                     {errorMessage?<div className="alert alert-danger">{errorMessage}</div>:''}
//                     <div className="form-group">
//                         <label>Email:</label>
//                         <input type="text"
//                         className="form-control"
//                         value={email}
//                         onInput={(event)=>setEmail(event.target.value)}
//                         />
//                     </div>
//                     <div className="form-group">
//                         <label>Password:</label>
//                         <input type="password"
//                         className="form-control"
//                         value={password}
//                         onInput={(event)=>setPassword(event.target.value)}
//                         />
//                     </div>
//                     <div className="form-group">
//                         <button className="btn btn-primary float-right" onClick={attemptLogin}>Login</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>)
// }

// export default checkGuest(Login);
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar";           // ✅ Navbar was missing
import { loginUser } from "../../services/api"; // ✅ correct import

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => { // ✅ renamed to avoid conflict with imported loginUser
    setErrorMessage("");

    if (!email || !password) {
      setErrorMessage("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      const res = await loginUser({ email, password }); // ✅ API call inside function

      // ✅ Save user + token to Redux
      dispatch(setUser({ token: res.data.token, ...res.data.user }));

      navigate("/home");
    } catch (error) {
      if (error.response?.data?.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Failed to login. Please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar /> {/* ✅ Navbar added */}
      <div className="container">
        <div className="row">
          <div className="col-8 offset-2">
            <h1>Login</h1>

            {errorMessage && (
              <div className="alert alert-danger">{errorMessage}</div>
            )}

            <div className="form-group mb-2">
              <label>Email:</label>
              <input
                type="email"               // ✅ type email not text
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)} // ✅ onChange not onInput
              />
            </div>

            <div className="form-group mb-3">
              <label>Password:</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="form-group">
              <button
                className="btn btn-primary float-end" // ✅ float-end not float-right (Bootstrap 5)
                onClick={handleLogin}
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login; // ✅ removed checkGuest wrapper — handle redirect in ProtectedRoute