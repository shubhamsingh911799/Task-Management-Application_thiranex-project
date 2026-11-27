import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard', { state: { username: username.trim() } });
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: '100vh', padding: 'var(--space-4)' }}>
      <div className="glass animate-fade-in" style={{ padding: 'var(--space-8)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', marginBottom: 'var(--space-2)' }}>Welcome Back</h1>
          <p className="text-muted">Sign in to manage your tasks</p>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input 
            label="Username"
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Enter your username"
          />
          
          <Input 
            label="Password"
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
          />
          
          <Button type="submit" style={{ marginTop: 'var(--space-2)' }}>
            Sign In
          </Button>
        </form>

        <div className="text-center text-sm" style={{ marginTop: 'var(--space-6)', color: 'var(--color-text-muted)' }}>
          Demo login only. Your username and password are not saved.
        </div>
      </div>
    </div>
  );
};

export default Login;
