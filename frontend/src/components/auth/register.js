// import axios from "axios";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../Navbar";
// import { registerUser } from "../../services/api";
// function Register() {
//     var [name, setName] = useState('');
//     var [email, setEmail] = useState('');
//     var [password, setPassword] = useState('');
//     var [passwordConf, setPasswordConf] = useState('');
//     var [errorMessage, setErrorMessage] = useState('');
//     var navigate = useNavigate();
//     function registerUser(){
//         var user = {
//             name: name,
//             email: email,
//             password: password,
//             password_confirmation: passwordConf
//         }
//         axios.post('https://demo-blog.mashupstack.com/api/register',user).then(response=>{
//             setErrorMessage('');
//             dispatch(setUser({ token: res.data.token, ...res.data.user }));
//             navigate('/login');
//         }).catch(error=>{
//             if(error.response.data.errors){
//                 setErrorMessage(Object.values(error.response.data.errors).join(' '));
//             }else{
//                 setErrorMessage('Failed to connect to api');
//             }
//         })
//     }
//     return <div>
//         <Navbar/>
//         <div className="container">
//             <div className="row">
//                 <div className="col-8 offset-2">
//                     <h1>store manager Signup</h1>
//                     {errorMessage?<div className="alert alert-danger">{errorMessage}</div>:''}
//                     <div className="form-group">
//                         <label>Name:</label>
//                         <input type="text"
//                         className="form-control"
//                         value={name}
//                         onInput={(event)=>setName(event.target.value)}
//                         />
//                     </div>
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
//                         <label>Confirm Password:</label>
//                         <input type="password"
//                         className="form-control"
//                         value={passwordConf}
//                         onInput={(event)=>setPasswordConf(event.target.value)}
//                         />
//                     </div>
//                     <div className="form-group">
//                         <button className="btn btn-primary float-right" onClick={registerUser}>Submit</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     </div>
// }

// export default Register;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Navbar from "../Navbar";
import { registerUser } from "../../services/api"; // ✅ correct import
import { setUser } from "../../store/authSlice";    // ✅ import setUser from redux

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConf, setPasswordConf] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch(); // ✅ moved inside component

  const handleRegister = async () => { // ✅ renamed to avoid conflict with imported registerUser
    setErrorMessage("");

    // ✅ Password match check on frontend
    if (password !== passwordConf) {
      setErrorMessage("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const res = await registerUser({ name, email, password }); // ✅ API call

      // ✅ Save user + token to Redux store
      dispatch(setUser({ token: res.data.token, ...res.data.user }));

      navigate("/home"); // ✅ go to home after register, not login
    } catch (error) {
      if (error.response?.data?.message) {
        setErrorMessage(error.response.data.message);
      } else {
        setErrorMessage("Failed to connect to server");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <div className="row">
          <div className="col-8 offset-2">
            <h1>Store Manager Signup</h1>

            {errorMessage && (
              <div className="alert alert-danger">{errorMessage}</div>
            )}

            <div className="form-group mb-2">
              <label>Name:</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)} // ✅ onChange not onInput
              />
            </div>

            <div className="form-group mb-2">
              <label>Email:</label>
              <input
                type="email" // ✅ type email for validation
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group mb-2">
              <label>Password:</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="form-group mb-3">
              <label>Confirm Password:</label>
              <input
                type="password"
                className="form-control"
                value={passwordConf}
                onChange={(e) => setPasswordConf(e.target.value)}
              />
            </div>

            <div className="form-group">
              <button
                className="btn btn-primary float-end"
                onClick={handleRegister}
                disabled={loading}
              >
                {loading ? "Registering..." : "Submit"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;