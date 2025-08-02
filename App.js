import React, { useState } from 'react';
import { Menu } from 'antd';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import BarChart from './BarChart';
import LineChart from './LineChart';
import 'antd/dist/reset.css';  // 推荐：清除 Ant 样式冲突（或用 antd/dist/antd.css）


function App() {
  const [selectedKey, setSelectedKey] = useState('bar'); //当前选中的菜单项
  const [isLoggedIn, setIsLoggedIn] = useState(false);  //表示用户是否登录
  const [showRegister, setShowRegister] = useState(false); //表示当前是否显示的是注册页面

  const handleLoginSuccess = () => {
    setIsLoggedIn(true); //登录成功时，跳转到图标页面
  };

  if (!isLoggedIn) {
    return showRegister ? ( 
      <RegisterPage onSwitchToLogin={() => setShowRegister(false)} />
    ) : (
      <LoginPage
        onLoginSuccess={handleLoginSuccess}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  return (
    <div>
      <Menu
        mode="horizontal"//横向展示菜单
        selectedKeys={[selectedKey]}//指定当前被选中的菜单项
        onClick={(e) => setSelectedKey(e.key)} //鼠标点击后，更新当前选中的键名
      >//下面两个是实际可点击的选项
        <Menu.Item key="bar">柱状图</Menu.Item>
        <Menu.Item key="line">折线图</Menu.Item>
      </Menu>

      {selectedKey === 'bar' && <BarChart />}
      {selectedKey === 'line' && <LineChart />}
    </div>
  );
}

export default App;
