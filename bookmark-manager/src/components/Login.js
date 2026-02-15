import React from "react";
import { auth, provider } from "../firebase";
import { signInWithPopup } from "firebase/auth";
import "./login.css"

function Login({ setUser }) {
  const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, provider);
    setUser(result.user);
  };

return (
  <div className="login-page">
    <div className="login-card">
      <h2>Bookmark Manager</h2>
      <button className="login-button" onClick={loginWithGoogle}>
        Login with Google
      </button>
    </div>
  </div>
);

}

export default Login;
