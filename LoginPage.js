import React, { useState } from 'react';

function LoginPage({ onLoginSuccess, onSwitchToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async () => {
    const res = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.success) {
      onLoginSuccess(); //登录成功，跳转到图表页面
    } else {
      setMessage('用户名或密码错误，登录失败');
    }
  };

  return (
    <div style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h2>欢迎登录数据可视化平台</h2>
      <input
        placeholder="用户名"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <br />
      <br />
      <input
        placeholder="密码"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <br />
      <br />
      <button onClick={handleLogin}>登录</button>
      <p style={{ color: 'red' }}>{message}</p>
      <p>
        <button onClick={onSwitchToRegister}>注册</button>
      </p>
    </div>
  );
}

export default LoginPage;
