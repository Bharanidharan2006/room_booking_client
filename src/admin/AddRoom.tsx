import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  InputNumber,
  Switch,
  Button,
  Typography,
  message,
} from "antd";
import axios from "axios";

const { Title } = Typography;

function AddRoom() {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await axios.post("http://localhost:8080/api/admin/add/room", values);
      message.success("Room added successfully!");
      setLoading(false);
      document.getElementById("add-room-form").reset();
    } catch (error) {
      console.error(error);
      message.error("Something went wrong!");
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
          <Title level={3} className="font-dm" style={{ color: "#dea193" }}>
            Add Room
          </Title>
          <p style={{ color: "gray", margin: 0 }}>
            Fill in the details to create a new room
          </p>
        </div>

        <Form
          id="add-room-form"
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            label="Room Number"
            name="roomNo"
            rules={[{ required: true, message: "Please enter room number" }]}
          >
            <Input placeholder="e.g. 101" />
          </Form.Item>

          <Form.Item
            label="Building Name"
            name="buildingName"
            rules={[{ required: true, message: "Please enter building name" }]}
          >
            <Input placeholder="e.g. Main Block" />
          </Form.Item>

          <Form.Item
            label="Capacity"
            name="capacity"
            rules={[{ required: true, message: "Please enter capacity" }]}
          >
            <InputNumber
              placeholder="e.g. 40"
              style={{ width: "100%" }}
              min={1}
            />
          </Form.Item>

          <Form.Item
            label="Has Projector?"
            name="projector"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item
            label="Is Classroom?"
            name="classroom"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item style={{ marginTop: "30px" }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
              style={{
                borderRadius: "8px",
                border: "2px solid #dea193",
                backgroundColor: "#dea193",
                color: "#fff",
                fontWeight: "bold",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#dea193";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#dea193";
                e.target.style.color = "#fff";
              }}
            >
              Add Room
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default AddRoom;
