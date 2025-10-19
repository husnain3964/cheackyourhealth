// import React, { useState } from "react";
// import axios from "axios";
// import "./login.css";

// const Login = () => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({ fullname: "", email: "", password: "" });
//   const [loading, setLoading] = useState(false);

//   const API_URL = "http://localhost:5000/api/auth";

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       let response;

//       if (isLogin) {
//         response = await axios.post(`${API_URL}/login`, {
//           email: formData.email,
//           password: formData.password,
//         });
//         // Save token if needed
//         localStorage.setItem("token", response.data.token);
//       } else {
//         response = await axios.post(`${API_URL}/signup`, {
//           name: formData.fullname,
//           email: formData.email,
//           password: formData.password,
//         });

//         setIsLogin(true);
//         setFormData({ fullname: "", email: "", password: "" });
//       }

//       alert(response.data.message || (isLogin ? "Login Successful ✅" : "Signup Successful ✅"));
//       console.log(`${isLogin ? "Login" : "Signup"} Response:`, response.data);
//     } catch (error) {
//       console.error("❌ Error:", error.response?.data || error.message);
//       alert(error.response?.data?.message || "Something went wrong ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <h2>{isLogin ? "Login" : "Sign Up"}</h2>

//         <form onSubmit={handleSubmit} className="auth-form">
//           {!isLogin && (
//             <input
//               type="text"
//               name="fullname"
//               placeholder="Full Name"
//               value={formData.fullname}
//               onChange={handleChange}
//               required
//             />
//           )}

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />

//           <button type="submit" className="btn-submit" disabled={loading}>
//             {loading ? (isLogin ? "Logging in..." : "Creating...") : isLogin ? "Login" : "Create Account"}
//           </button>
//         </form>

//         <p className="toggle-text">
//           {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
//           <span
//             onClick={() => {
//               setIsLogin(!isLogin);
//               setFormData({ fullname: "", email: "", password: "" });
//             }}
//             style={{ cursor: "pointer", color: "blue" }}
//           >
//             {isLogin ? "Sign Up" : "Login"}
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;





import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = ({ setIsAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ fullname: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/auth";
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let response;

      if (isLogin) {
        response = await axios.post(`${API_URL}/login`, {
          email: formData.email,
          password: formData.password,
        });

        localStorage.setItem("token", response.data.token);
        setIsAuthenticated(true);       // Notify App about login
        navigate("/dashboard");         // Redirect to dashboard

      } else {
        response = await axios.post(`${API_URL}/signup`, {
          name: formData.fullname,
          email: formData.email,
          password: formData.password,
        });

        alert(response.data.message || "Signup Successful ✅");
        setIsLogin(true);
        setFormData({ fullname: "", email: "", password: "" });
      }

      console.log(`${isLogin ? "Login" : "Signup"} Response:`, response.data);
    } catch (error) {
      console.error("❌ Error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <input
              type="text"
              name="fullname"
              placeholder="Full Name"
              value={formData.fullname}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? (isLogin ? "Logging in..." : "Creating...") : isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        <p className="toggle-text">
          {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setFormData({ fullname: "", email: "", password: "" });
            }}
            style={{ cursor: "pointer", color: "blue" }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
