import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})

export class Login {
  // ---- LOGIN BACKEND ----
  email = '';
  password = '';
  errorMessage = '';
  success = false;

  // ---- UI TOGGLE REGISTER/LOGIN ----
  isLoginMode: boolean = true;
  regFirstname = '';
  regLastname = '';
  regEmail = '';
  regPassword = '';

  constructor(private router: Router) {}

  // Switch UI → mode LOGIN
  login() {
    this.isLoginMode = true;
    this.errorMessage = '';
    this.success = false;
  }

  // Switch UI → mode REGISTER
  register() {
    this.isLoginMode = false;
    this.errorMessage = '';
    this.success = false;
  }

  // ---- REGISTER API ----
  async registerUser() {
    this.errorMessage = '';
    this.success = false;

    const body = {
      email: this.regEmail,
      password: this.regPassword,
      name: this.regLastname,         
      firstname: this.regFirstname    
    };

    try {
      const res = await fetch('https://localhost/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        credentials: 'include'
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.msg || data?.error || 'Register failed');
      }

      console.log("Register success:", data);
      this.success = true;
      this.errorMessage = " Compte créé avec succès !";

      // ---- Redirection après création du compte ----
      setTimeout(() => {
        this.router.navigate(['/todo']);
      }, 800);

    } catch (err: any) {
      this.errorMessage = "Erreur d'inscription : " + err.message;
      console.error(err);
    }
  }

  // ---- LOGIN API ----
  async loginUser() {
    this.errorMessage = '';
    this.success = false;

    const body = {
      email: this.email,
      password: this.password
    };

    try {
      const res = await fetch('https://localhost/api/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body),
        credentials: 'include'
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.msg || 'Login failed');
      }

      console.log("Login success:", data);
      this.success = true;

      if (data.token) {
        localStorage.setItem("authToken", data.token);
      }

      // Redirection après login
      this.router.navigate(['/todo']);

    } catch (err: any) {
      this.errorMessage = 'Erreur de connexion : ' + err.message;
      console.error(err);
    }
  }

  // ---- FORM SUBMIT ----
  onSubmit() {
    if (this.isLoginMode) {
      this.loginUser();
    } else {
      if (this.regEmail && this.regFirstname && this.regLastname && this.regPassword) {
        this.registerUser();
      } else {
        this.errorMessage = "Remplis tous les champs pour t'inscrire.";
      }
    }
  }
}
