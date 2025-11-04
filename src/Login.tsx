import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Form, Input, Button, Typography, message } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import axios from "axios";

const { Title } = Typography;

function Login() {
  const { role } = useParams(); // "faculty" or "representative"
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // POST request with { username, password } payload
      const response = await axios.post(
        `http://localhost:8080/api/auth/${role}/login`,
        {
          username: values.username,
          password: values.password,
        },
        {
          withCredentials: false,
        }
      );

      const { token } = response.data;
      localStorage.setItem("jwt", token);
      navigate(`/${role}/home`);
      message.success("Login Successful");
    } catch (error) {
      console.error(error);
      message.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Card
        style={{
          width: 400,
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
        bodyStyle={{ padding: "40px 30px" }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Title
            level={3}
            style={{
              marginBottom: "10px",
              fontFamily: "DM Serif Display",
              fontSize: "25px",
            }}
          >
            {role.charAt(0).toUpperCase() + role.slice(1)} Login
          </Title>
          <p style={{ color: "gray", margin: 0 }}>
            Please enter your credentials to continue
          </p>
        </div>

        <Form
          layout="vertical"
          name="loginForm"
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please enter your username" }]}
          >
            <Input
              prefix={<UserOutlined style={{ color: "#dea193" }} />}
              placeholder="Username"
              className="login-input"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "#dea193" }} />}
              placeholder="Password"
              className="login-input"
            />
          </Form.Item>

          <Form.Item style={{ marginTop: "30px" }}>
            <Button
              htmlType="submit"
              block
              size="large"
              loading={loading}
              className="custom-login-btn"
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default Login;
