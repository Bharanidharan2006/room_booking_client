import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Row, Col, Typography } from "antd";
import { UserOutlined, TeamOutlined } from "@ant-design/icons";

const { Title } = Typography;

function RoleSelection() {
  const navigate = useNavigate();

  const roles = [
    {
      name: "Faculty",
      icon: <UserOutlined style={{ fontSize: "48px", color: "#1677ff" }} />,
      path: "faculty",
    },
    {
      name: "Representative",
      icon: <TeamOutlined style={{ fontSize: "48px", color: "#52c41a" }} />,
      path: "rep",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        overflow: "hidden", // ✅ prevents any overflow from scaling
      }}
    >
      <Title level={2} style={{ marginBottom: "50px" }}>
        Select Your Role
      </Title>

      <Row
        gutter={[40, 40]}
        justify="center"
        style={{ width: "100%", maxWidth: "500px" }}
      >
        {roles.map((role) => (
          <Col key={role.name} xs={20} sm={12}>
            <Card
              hoverable
              onClick={() => navigate(`/login/${role.path}`)}
              style={{
                height: 160,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                borderRadius: "20px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
              }}
            >
              <div style={{ marginBottom: "10px" }}>{role.icon}</div>
              <Title
                level={5}
                style={{ margin: 0, whiteSpace: "nowrap", overflow: "hidden" }}
              >
                {role.name}
              </Title>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default RoleSelection;
