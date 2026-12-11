
import React, { useState, useContext } from "react";
import Footer from "../Components/Footer";
import "../styles/Login.css";
import { Link } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";

function SignUp({ onLogin }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { lang } = useContext(LanguageContext);
  const isEnglish = lang === "en";

  const handleSignUp = (e) => {
    e.preventDefault();

    if (
      !fullName.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim()
    ) {
      alert(
        isEnglish
          ? "Please fill in all fields."
          : "Veuillez remplir tous les champs."
      );
      return;
    }

    if (password !== confirmPassword) {
      alert(
        isEnglish
          ? "Passwords do not match."
          : "Les mots de passe ne correspondent pas."
      );
      return;
    }

    if (password.length < 8) {
      alert(
        isEnglish
          ? "Password must be at least 8 characters."
          : "Le mot de passe doit contenir au moins 8 caractères."
      );
      return;
    }

    alert(
      isEnglish
        ? "Sign Up successful!"
        : "Inscription réussie !"
    );
    onLogin();
   alert(isEnglish ? "Sign Up successful!" : "Inscription réussie !");
  };

  return (
    <div>
      <div className="login-page">
        <div className="login-box">
          <h1>{isEnglish ? "Welcome" : "Bienvenue"}</h1>

          <h3>{isEnglish ? "Sign Up" : "Créer un compte"}</h3>

          <form onSubmit={handleSignUp}>
            <input
              type="text"
              placeholder={isEnglish ? "Full Name" : "Nom complet"}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />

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

            <input
              type="password"
              placeholder={
                isEnglish ? "Confirm Password" : "Confirmer le mot de passe"
              }
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <button className="btn-login" type="submit">
              {isEnglish ? "Sign Up" : "S'inscrire"}
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default SignUp;
