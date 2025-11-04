import React, { useState } from "react";
import { Form, Input, InputNumber, Button, notification, Card } from "antd";
import axios from "axios";

const CreateClass = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      // Send POST request to backend
      await axios.post("http://localhost:8080/api/admin/add/classes", {
        className: values.className,
        capacity: values.capacity,
        facultyAdvisorId: values.facultyAdvisorId,
      });

      notification.success({
        message: "Class Created",
        description: `Class "${values.className}" has been successfully created.`,
      });

      form.resetFields(); // Clear all inputs on success
    } catch (error) {
      notification.error({
        message: "Error Creating Class",
        description: error.response?.data || "An error occurred.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <Card
        title="Create New Class"
        bordered={false}
        className="w-full max-w-md shadow-lg rounded-2xl"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          {/* Class Name */}
          <Form.Item
            label="Class Name"
            name="className"
            rules={[
              { required: true, message: "Please enter the class name!" },
            ]}
          >
            <Input placeholder="Enter class name (e.g., CSE-A)" />
          </Form.Item>

          {/* Capacity */}
          <Form.Item
            label="Capacity"
            name="capacity"
            rules={[
              { required: true, message: "Please enter class capacity!" },
            ]}
          >
            <InputNumber
              min={1}
              placeholder="Enter capacity"
              className="w-full"
            />
          </Form.Item>

          {/* Faculty Advisor ID */}
          <Form.Item
            label="Faculty Advisor ID"
            name="facultyAdvisorId"
            rules={[
              { required: true, message: "Please enter faculty advisor ID!" },
            ]}
          >
            <Input placeholder="Enter faculty advisor ID" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full"
            >
              Create Class
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default CreateClass;
