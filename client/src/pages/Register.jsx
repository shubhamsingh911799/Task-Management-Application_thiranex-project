import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const res = await fetch(`${apiUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Auto login after registration
      login(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center" style={{ minHeight: '100vh', padding: 'var(--space-4)' }}>
      <div className="glass animate-fade-in" style={{ padding: 'var(--space-8)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '400px' }}>
        <div className="text-center mb-4">
          <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: '700', marginBottom: 'var(--space-2)' }}>Create Account</h1>
          <p className="text-muted">Join to start managing your tasks</p>
        </div>
        
        {error && (
          <div className="mb-4" style={{ padding: 'var(--space-3)', backgroundColor: 'var(--color-danger)', color: 'white', borderRadius: 'var(--radius-md)', fontSize: 'var(--font-size-sm)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input 
            label="Username"
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Choose a username"
          />
          
          <Input 
            label="Password"
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Create a password"
          />
          
          <Button type="submit" disabled={loading} style={{ marginTop: 'var(--space-2)' }}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </Button>
        </form>

        <div className="text-center mt-4 text-sm" style={{ marginTop: 'var(--space-6)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: '500' }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
