import React from "react";
import { Button, Layout } from "antd";
const { Header, Footer, Content } = Layout;

import "../faculty.css";
import { useNavigate } from "react-router-dom";

const HeaderComponent = ({ avatar }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("jwt");
    navigate("/login", { replace: true });
  };
  return (
    <Header className="header">
      <div className="demo_logo">{avatar && avatar[0]}</div>
      <Button type="primary" onClick={() => handleLogout()}>
        Logout
      </Button>
    </Header>
  );
};

export default HeaderComponent;
