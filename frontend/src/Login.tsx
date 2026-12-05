
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [name, setname] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();

  const User = {
    id: 1,
    username: "admin",
    password: "admin123"
  };
// NO reload
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      name === User.username &&
      password === User.password
    ) {
      alert("Login Successful!");
      navigate("/dashboard");
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login Page</h2>
        

        <label>Username</label>
        <input
          type="text"
          placeholder="Enter your username"
          value={name}
          onChange={(e) => setname(e.target.value)}
          required
        /> <br></br>

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br></br>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;