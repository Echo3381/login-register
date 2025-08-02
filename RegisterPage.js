import React, { useState } from 'react';

function RegisterPage({ onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleRegister = async () => {
    const res = await fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();

    if (data.success) {
      setSuccess(true);
      setMessage('注册成功！请返回登录');
    } else {
      setSuccess(false);
      setMessage(data.message || '注册失败');
    }
  };

  return (
    <div style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h2>注册新账户</h2>
      <input
        placeholder="用户名"
        value={username}
        onChange={e => setUsername(e.target.value)}
      /><br /><br />
      <input
        placeholder="密码"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      /><br /><br />
      <button onClick={handleRegister}>注册</button>
      <p style={{ color: success ? 'green' : 'red' }}>{message}</p>
      <p>
        <button onClick={onSwitchToLogin}>返回登录</button>
      </p>
    </div>
  );
}

export default RegisterPage;
