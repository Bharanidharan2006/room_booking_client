import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  DatePicker,
  Descriptions,
  Flex,
  InputNumber,
  Layout,
  Modal,
  Select,
  message,
  notification,
} from "antd";
import axios from "axios";
import "./representative.css";
import HeaderComponent from "../faculty/components/HeaderComponent";
import { useNavigate } from "react-router-dom";
import { RoomAvailability } from "./RoomAvailability";

type NotificationType = "success" | "info" | "warning" | "error";

const Context = React.createContext({ name: "Default" });

const periodOptions = Array.from({ length: 8 }, (_, i) => ({
  label: i + 1,
  value: i + 1,
}));

const buildingOptions = [
  { label: "Red Building", value: "Red Building" },
  { label: "Knowledge Park", value: "Knowledge Park" },
];

export const Booking = () => {
  const navigate = useNavigate();
  // Inputs
  const [building, setBuilding] = useState<string | undefined>(undefined);
  const [date, setDate] = useState<string | null>(null);
  const [periods, setPeriods] = useState<number[]>([]);
  const contextValue = useMemo(() => ({ name: "Ant Design" }), []);
  // Availability data from backend
  const [availabilityData, setAvailabilityData] = useState<any[]>([]);
  const [api, contextHolder] = notification.useNotification();

  const openNotificationWithIcon = (
    type: NotificationType,
    message: string,
    description: string
  ) => {
    api[type]({
      message,
      description,
    });
  };
  const handleGetAvailability = async () => {
    if (!building || !date || periods.length === 0) {
      message.error("Please select building, date, and periods");
      return;
    }

    const payload = {
      buildingName: building,
      date: date,
      periods: periods,
    };

    try {
      const token = localStorage.getItem("jwt");
      if (!token) {
        navigate("/login", { replace: true });
        return;
      }
      const res = await axios.post(
        "http://localhost:8080/api/booking/availability",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(res.data);
      setAvailabilityData(res.data);
    } catch (err: any) {
      console.error(err);
      message.error("Failed to fetch availability");
    }
  };

  return (
    <Context.Provider value={contextValue}>
      {contextHolder}
      <HeaderComponent />

      <div className="container">
        <h1 className="font-dm text-2xl text-black font-bold mb-8">
          Add a Booking
        </h1>
        {/* Selection inputs */}
        <div className="selection_container">
          <Select
            title="Building"
            options={buildingOptions}
            placeholder="Select a Building"
            onChange={(val) => setBuilding(val)}
            style={{ width: 200, marginRight: 10 }}
          />
          <DatePicker
            title="Date"
            onChange={(date, dateString) => setDate(dateString)}
            style={{ marginRight: 10 }}
          />
          <div style={{ display: "inline-block", marginRight: 10 }}>
            <span style={{ marginRight: 10 }}>Select Periods</span>
            <Select
              title="Periods"
              mode="multiple"
              options={periodOptions}
              placeholder="Select Periods"
              onChange={(vals) => setPeriods(vals as number[])}
              style={{ width: 150 }}
            />
          </div>

          <Button
            type="primary"
            className="custom-login-btn"
            style={{
              paddingInline: 15,
              paddingBlock: 20,
              fontWeight: 500,
            }}
            onClick={handleGetAvailability}
          >
            Get Availability
          </Button>
        </div>

        <div className="availability_container">
          <RoomAvailability
            rooms={availabilityData}
            selectedDate={date}
            selectedPeriods={periods}
            refreshRooms={handleGetAvailability}
            openNotificationWithIcon={openNotificationWithIcon}
          />
        </div>
      </div>
    </Context.Provider>
  );
};
