import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { useState } from "react";
import { login } from "../../../store/slices/auth/userSlice";
import { ToastContainer, Bounce } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState<string>("");
  const [username, setUsername] = useState<string>("");

  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth.user);

  const handleOnSubmitLogin = async () => {
    try {
      const resultAction = await dispatch(
        login({ username: username, password: password })
      );
      if (login.fulfilled.match(resultAction)) {
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <h1>Login Page</h1>
      <div>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button onClick={handleOnSubmitLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
