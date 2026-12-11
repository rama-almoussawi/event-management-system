
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";

import Footer from "../Components/Footer";
import "../styles/Login.css";

import { LanguageContext } from "../context/LanguageContext";

function Login({ onLogin }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { lang } = useContext(LanguageContext);
  const isEnglish = lang === "en";

  const handleLogin = (e) => {
    e.preventDefault();

    if (email.trim() && password.trim()) {

      onLogin();

      alert(
        isEnglish
          ? "Login successful!"
          : "Connexion réussie !"
      );

    } else {
      alert(
        isEnglish
          ? "Please fill in all fields."
          : "Veuillez remplir tous les champs."
      );
    }
  };

  return (
    <div>
      <div className="login-page">
        <div className="login-box">

          <h1>{isEnglish ? "Welcome" : "Bienvenue"}</h1>

          <h3>{isEnglish ? "Login" : "Connexion"}</h3>

          <form onSubmit={handleLogin}>

            <input
              type="email"
              placeholder={isEnglish ? "Email" : "E-mail"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder={isEnglish ? "Password" : "Mot de passe"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="btn-login" type="submit">
              {isEnglish ? "Login" : "Se connecter"}
            </button>

            <p>
              {isEnglish
                ? "Don't have an account?"
                : "Vous n'avez pas de compte ?"}{" "}

              <Link to="/signup">
                {isEnglish ? "Sign Up" : "S'inscrire"}
              </Link>
            </p>

          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Login;
