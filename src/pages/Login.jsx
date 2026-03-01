import React, { useState } from 'react';
import { User, Lock, Mail, Calendar, Users, PenTool, Hash } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../index.css';


const Login = () => {
  const [isOn, setIsOn] = useState(false);
  const [isLoginView, setIsLoginView] = useState(true);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    rePassword: '',
    gender: 'male',
    dateOfBirth: ''
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(
        'https://route-posts.routemisr.com/users/signin',
        {
          email: loginData.email,
          password: loginData.password
        },
        {
          headers: { 'Content-Type': 'application/json' }
        }
      );

      const { data, success } = response.data;
      if (success) {
        localStorage.setItem('userToken', data.token);
        navigate('/home');
      } else {
        setError(data.message || 'فشل تسجيل الدخول');
      }

    } catch (err) {
      console.log("Login Error Details:", err.response?.data);


      const errorMsg = err.response?.data?.message || err.response?.data?.errors || 'Check your email or password';
      setError(errorMsg);

    } finally {

      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.post('https://route-posts.routemisr.com/users/signup', registerData);
      if (data.message === 'success') {
        setIsLoginView(true);
        alert('Account created successfully!');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`main-screen ${isOn ? 'bg-active' : 'bg-dark'}`}>
      <div className="layout-wrapper">
        <div className="lamp-container">
          <div className={`lamp-top ${isOn ? 'light-glow' : ''}`}></div>
          <div className="lamp-pole"></div>
          <div className="lamp-foot"></div>
          <div className="switch-string" onClick={() => setIsOn(!isOn)}>
            <div className="string-line"></div>
            <div className="string-ball"></div>
          </div>
        </div>

        {isOn && (
          <div className="auth-card animate-fade-in">
            <div className="tabs-header">
              <button className={isLoginView ? 'tab-active' : 'tab-off'} onClick={() => setIsLoginView(true)}>Login</button>
              <button className={!isLoginView ? 'tab-active' : 'tab-off'} onClick={() => setIsLoginView(false)}>Register</button>
            </div>

            {error && <div className="alert alert-danger p-1 small text-center">{error}</div>}

            {isLoginView ? (
              <form className="form-content" onSubmit={handleLogin}>
                <h2 className="title">Log in to Route Posts</h2>
                <div className="input-box">
                  <User size={18} className="icon" />

                  <input name="email" placeholder="Email or username" required onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} />
                </div>
                <div className="input-box">
                  <Lock size={18} className="icon" />
                  <input type="password" placeholder="Password" required onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} />
                </div>
                <button type="submit" className="btn-main" disabled={loading}>{loading ? 'Logging in...' : 'Log In'}</button>
              </form>
            ) : (
              <form className="form-content" onSubmit={handleRegister}>
                <h2 className="title">Create a new account</h2>

                <div className="input-box">
                  <PenTool size={16} className="icon" />
                  <input type="text" placeholder="Full name" required onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })} />
                </div>

                <div className="input-box">
                  <Hash size={16} className="icon" />
                  <input type="text" placeholder="Username (optional)" />
                </div>

                <div className="input-box">
                  <Mail size={16} className="icon" />
                  <input type="email" placeholder="Email address" required onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} />
                </div>

                <div className="input-box">
                  <Users size={16} className="icon" />
                  <select className="custom-select" onChange={(e) => setRegisterData({ ...registerData, gender: e.target.value })}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>

                <div className="input-box">
                  <Calendar size={16} className="icon" />
                  <input type="date" required onChange={(e) => setRegisterData({ ...registerData, dateOfBirth: e.target.value })} />
                </div>

                <div className="input-box">
                  <Lock size={16} className="icon" />
                  <input type="password" placeholder="Password" required onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} />
                </div>
                <div className="input-box">
                  <Lock size={16} className="icon" />
                  <input type="password" placeholder="Confirm password" required onChange={(e) => setRegisterData({ ...registerData, rePassword: e.target.value })} />
                </div>

                <button type="submit" className="btn-main" disabled={loading}>{loading ? 'Creating account...' : 'Create New Account'}</button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;