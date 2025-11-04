import React, { useState } from "react";
import { Form, Input, Button, Card, Typography, notification } from "antd";
import axios from "axios";

const { Title } = Typography;

function FacultyAdvisorForm() {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm(); // ✅ to reset form fields

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8080/api/admin/add/faculty",
        values
      );

      // ✅ Notification on success
      notification.success({
        message: "Faculty Advisor Created",
        description: `${response.data.facultyName} was successfully added.`,
        placement: "topRight",
      });

      form.resetFields(); // ✅ clears the inputs
    } catch (error) {
      console.error(error);
      notification.error({
        message: "Creation Failed",
        description: "Something went wrong while creating the Faculty Advisor.",
        placement: "topRight",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <Card
        style={{
          width: 400,
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Title level={3} className="font-dm text-[#dea193]">
            Create Faculty Advisor
          </Title>
          <p className="text-gray-500">
            Enter details to create a new faculty advisor
          </p>
        </div>

        <Form
          layout="vertical"
          form={form}
          onFinish={onFinish}
          requiredMark={false}
        >
          <Form.Item
            label="Faculty Name"
            name="facultyName"
            rules={[{ required: true, message: "Please enter the name" }]}
          >
            <Input placeholder="Faculty Name" />
          </Form.Item>

          <Form.Item
            label="User ID"
            name="userId"
            rules={[
              { required: true, message: "Please enter a unique User ID" },
            ]}
          >
            <Input placeholder="User ID" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter a password" }]}
          >
            <Input.Password placeholder="Password" />
          </Form.Item>

          <Form.Item style={{ marginTop: "20px" }}>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
              style={{
                backgroundColor: "#dea193",
                borderColor: "#dea193",
                borderRadius: "8px",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#dea193";
                e.currentTarget.style.border = "2px solid #dea193";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#dea193";
                e.currentTarget.style.color = "white";
                e.currentTarget.style.border = "none";
              }}
            >
              Create
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default FacultyAdvisorForm;
