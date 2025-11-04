import React, { useState } from "react";
import { Card, Descriptions, Button, Flex, Modal, InputNumber } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

interface Booking {
  capacity: number;
  classes: { className: string; classId: number }[];
  facultyAdvisor: any;
}

type NotificationType = "success" | "info" | "warning" | "error";

interface Room {
  roomId: number;
  roomNo: string;
  buildingName: string;
  capacity: number;
  bookings: Booking[];
  classroom: boolean;
  projector: boolean;
}

type RoomAvailabilityProps = {
  rooms: Room[];
  selectedDate: string; // from parent DatePicker
  selectedPeriods: number[];
  refreshRooms: () => Promise<void>;
  openNotificationWithIcon: (
    type: NotificationType,
    message: string,
    description: string
  ) => void; // from parent multi-select          // logged-in rep's classes
};

export const RoomAvailability: React.FC<RoomAvailabilityProps> = ({
  rooms,
  selectedDate,
  selectedPeriods,
  refreshRooms,
  openNotificationWithIcon,
}) => {
  const [bookingModal, setBookingModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const { repId, classId } = useParams();
  const [bookingCapacity, setBookingCapacity] = useState(1);
  const navigate = useNavigate();

  const getAvailableCapacity = (room: Room) => {
    if (!room.bookings || room.bookings.length === 0) {
      return room.capacity;
    }
    const bookedCapacity = room.bookings
      .filter((b) => b.facultyAdvisor == null)
      .reduce((sum, booking) => sum + booking.capacity, 0);
    return Math.max(room.capacity - bookedCapacity, 0);
  };

  const getBookedBy = (room: Room) => {
    if (!room.bookings || room.bookings.length === 0) return "None";
    return room.bookings
      .filter((b) => b.facultyAdvisor == null)
      .flatMap((b) => b.classes.map((c) => c.className))
      .join(", ");
  };

  const openBookingModal = (room: Room) => {
    setSelectedRoom(room);
    setBookingCapacity(1);
    setBookingModal(true);
  };

  const handleBook = async () => {
    const payload = {
      date: selectedDate,
      periods: selectedPeriods,
      classIds: [Number.parseInt(classId ?? "0")],
      capacity: bookingCapacity,
      roomId: selectedRoom?.roomId,
      repUserId: repId,
    };

    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/booking/rep", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookingModal(false);
      await refreshRooms();
      openNotificationWithIcon(
        "success",
        "Success",
        "Booking added successfully!"
      );
    } catch (error) {
      console.error(error);
      openNotificationWithIcon(
        "error",
        "Error",
        "Error occured in booking the respective room"
      );
    }
  };

  return (
    <>
      <Modal
        title="Select Capacity"
        onOk={() => {
          handleBook();
        }}
        onCancel={() => setBookingModal(false)}
        open={bookingModal}
        okText="Book"
      >
        <label htmlFor="capacity" style={{ marginRight: 15 }}>
          Capacity
        </label>
        <InputNumber
          min={1}
          max={selectedRoom ? getAvailableCapacity(selectedRoom) : 1} // dynamic max
          defaultValue={1}
          value={bookingCapacity}
          onChange={(value) => setBookingCapacity(value || 1)}
          id="capacity"
        />
      </Modal>
      <Flex wrap justify="start" style={{ gap: 16 }}>
        {rooms.map((room, idx) => {
          const availableCapacity = getAvailableCapacity(room);
          const bookedBy = getBookedBy(room);
          return (
            <Card
              key={room.roomId}
              title={`Room No: ${room.roomNo}`}
              className="availability_card"
            >
              <Descriptions
                column={{ xs: 1, sm: 1, md: 1, xl: 1, xxl: 1 }}
                style={{ marginBottom: 15 }}
              >
                <Descriptions.Item label="Total Capacity">
                  {room.capacity}
                </Descriptions.Item>
                <Descriptions.Item label="Available Capacity">
                  {availableCapacity}
                </Descriptions.Item>
                <Descriptions.Item label="Booked By">
                  {room.bookings && room.bookings.length > 0
                    ? room.bookings
                        .flatMap((booking) =>
                          booking.classes.map((c) => c.className)
                        )
                        .join(", ")
                    : "None"}
                </Descriptions.Item>
                <Descriptions.Item label="Projector">
                  {room.projector ? "Available" : "Not Available"}
                </Descriptions.Item>
              </Descriptions>
              <Button
                type="primary"
                disabled={availableCapacity === 0} // if fully booked
                onClick={() => openBookingModal(room)}
                className="custom-login-btn"
                style={{
                  fontWeight: 500,
                }}
              >
                Book
              </Button>
            </Card>
          );
        })}
      </Flex>
    </>
  );
};
