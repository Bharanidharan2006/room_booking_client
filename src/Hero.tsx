import React, { useState } from "react";
import { Button, Modal, Form, Input, Checkbox, message } from "antd";
import { LoginOutlined, BookOutlined } from "@ant-design/icons";
import "./App.css";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginClick = (role) => {
    setUserRole(role);
    setIsModalOpen(true);
  };

  const handleModalOk = (values) => {
    setIsLoading(true);
    setTimeout(() => {
      message.success(`Logged in as ${userRole}`);
      setIsLoading(false);
      setIsModalOpen(false);
    }, 1500);
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
    setUserRole(null);
  };

  return (
    <div className="hero-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo-section">
            <BookOutlined className="logo-icon" />
            <span className="logo-text">SpaceBook</span>
          </div>
          <div className="nav-buttons">
            <Button
              type="text"
              size="large"
              onClick={() => handleLoginClick("Faculty Advisor")}
              className="nav-btn faculty-btn"
            >
              Faculty Login
            </Button>
            <Button
              type="primary"
              size="large"
              onClick={() => handleLoginClick("Representative")}
              className="nav-btn rep-btn"
            >
              Representative Login
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="animated-shape shape-1"></div>
          <div className="animated-shape shape-2"></div>
          <div className="animated-shape shape-3"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-heading">Seamless Space, Smarter Schedules</h1>

          <p className="hero-subheading fade-in-up">
            Book halls for assessments and classrooms for coursework—all in one
            place.
            <br />
            Stay organized, stay on track.
          </p>

          <div className="hero-buttons fade-in-up-delay">
            <Button
              type="primary"
              size="large"
              icon={<LoginOutlined />}
              onClick={() => handleLoginClick("Faculty Advisor")}
              className="cta-btn faculty-cta"
            >
              Faculty Advisor Login
            </Button>
            <Button
              type="default"
              size="large"
              icon={<LoginOutlined />}
              onClick={() => handleLoginClick("Representative")}
              className="cta-btn rep-cta"
            >
              Representative Login
            </Button>
          </div>

          <div className="trust-indicators fade-in-up-delay-2">
            <div className="indicator">
              <h3>500+</h3>
              <p>Rooms Available</p>
            </div>
            <div className="indicator">
              <h3>2000+</h3>
              <p>Successful Bookings</p>
            </div>
            <div className="indicator">
              <h3>24/7</h3>
              <p>Instant Booking</p>
            </div>
          </div>
        </div>
      </section>

      {/* Login Modal */}
      <Modal
        title={`${userRole} Login`}
        open={isModalOpen}
        onCancel={handleModalCancel}
        footer={null}
        centered
        className="login-modal"
      >
        <Form layout="vertical" onFinish={handleModalOk} autoComplete="off">
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="your.email@college.edu" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password placeholder="••••••••" />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Remember me</Checkbox>
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            loading={isLoading}
            size="large"
          >
            Login
          </Button>
        </Form>
      </Modal>
    </div>
  );
};

export default Hero;
