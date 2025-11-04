import {
  Button,
  Card,
  Descriptions,
  notification,
  Input,
  Layout,
  Modal,
  Select,
  message,
  DatePicker,
} from "antd";
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import "./faculty.css";
import HeaderComponent from "./components/HeaderComponent";
import { useNavigate } from "react-router-dom";
import FacultyRepresentatives from "./components/FacultyRepresentatives";

type NotificationType = "success" | "info" | "warning" | "error";

const Context = React.createContext({ name: "Default" });
const periodOptions = Array.from({ length: 8 }, (_, i) => ({
  label: i + 1,
  value: i + 1,
}));

export const Home = () => {
  const navigate = useNavigate();
  const [repModal, setRepModal] = useState(false);
  const [classModal, setClassModal] = useState(false);
  const [faculty, setFaculty] = useState<any>();
  const [classData, setClassData] = useState<any>();

  const contextValue = useMemo(() => ({ name: "Ant Design" }), []);

  // For Add Representative
  const [repName, setRepName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  // For Add Classroom
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null);
  const [roomsList, setRoomsList] = useState<
    {
      roomId: number;
      roomNo: string;
      capacity: number;
      projector: boolean;
      classroom: boolean;
      buildingName: string;
    }[]
  >([]);
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [api, contextHolder] = notification.useNotification();
  const [assessPeriodModal, setAssessPeriodModal] = useState(false);
  const [periods, setPeriods] = useState<number[]>([]);
  const [fromDate, setFromDate] = useState<string | null>(null);
  const [toDate, setToDate] = useState<string | null>(null);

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

  const fetchFacultyData = () => {
    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    axios
      .get("http://localhost:8080/api/faculty/token", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((d) => {
        setFaculty(d.data);
        console.log(d.data);

        axios
          .get("http://localhost:8080/api/booking/faculty", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((d) => {
            setClassData(d.data[0]);
          });
      })
      .catch((e) => console.log(e));
  };

  useEffect(() => {
    fetchFacultyData();
  }, []);

  // Fetch rooms when building changes
  useEffect(() => {
    if (selectedBuilding) {
      const token = localStorage.getItem("jwt");
      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      axios
        .get(`http://localhost:8080/api/booking/rooms/${selectedBuilding}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          setRoomsList(res.data);
          setSelectedRoom(null); // reset selected room
        })
        .catch((err) => {
          openNotificationWithIcon(
            "error",
            "Error",
            "Failed to fetch room details for the selected building"
          );
        });
    }
  }, [selectedBuilding]);

  const handleAddRep = () => {
    const payload = {
      name: repName,
      rollNo: Number.parseInt(rollNo),
      userId,
      password,
    };
    console.log(payload);

    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    axios
      .post("http://localhost:8080/api/faculty/rep", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        openNotificationWithIcon(
          "success",
          "Success",
          "Representative details added successfully!"
        );
        setRepModal(false);
        setRepName("");
        setRollNo("");
        setUserId("");
        setPassword("");
        fetchFacultyData();
      })
      .catch((err) => {
        console.error(err);
        openNotificationWithIcon(
          "error",
          "Error",
          "Failed to add representative"
        );
      });
  };

  const handleAddAssessPeriodBookingAllowance = () => {
    const payload = {
      periods: periods,
      fromDate: fromDate,
      toDate: toDate,
    };

    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    axios
      .post("http://localhost:8080/api/booking/faculty/assess", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((d) => {
        openNotificationWithIcon(
          "success",
          "Success",
          "Assess Period Booking Allowance added successfully"
        );
        setAssessPeriodModal(false);
        setFromDate(null);
        setToDate(null);
        setPeriods([]);
        fetchFacultyData();
      })
      .catch((e) => {
        openNotificationWithIcon(
          "error",
          "Error",
          "Error in adding assess period allowance"
        );
      });
  };

  const handleAddClassroom = () => {
    if (!selectedRoom) {
      message.warning("Please select a room");
      return;
    }

    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    const payload = {
      roomId: selectedRoom,
      userId: faculty.userId,
      classId: faculty.classId,
    };

    axios
      .post("http://localhost:8080/api/booking/faculty", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        openNotificationWithIcon(
          "success",
          "Success",
          "Classroom added successfully"
        );
        setClassModal(false);
        setSelectedBuilding(null);
        setRoomsList([]);
        setSelectedRoom(null);
        fetchFacultyData();
        // Optionally: refresh classroom info
      })
      .catch((err) => {
        openNotificationWithIcon("error", "Error", "Failed to add classroom");
      });
  };

  const selectedRoomInfo = roomsList.find((r) => r.roomId === selectedRoom);

  return (
    <Context.Provider value={contextValue}>
      {contextHolder}

      <HeaderComponent />

      <div style={{ marginTop: 30, marginBottom: 30, padding: "0 40px" }}>
        {/* Faculty Info */}
        <Descriptions
          title="Faculty Info"
          styles={{
            title: {
              fontSize: 22,
              fontWeight: 700,
              fontFamily: "DM Serif Display",
            },
            label: {
              fontWeight: 600,
              fontSize: 14,
              color: "black",
            },
          }}
          bordered
          layout="horizontal"
          column={{ xs: 1, sm: 1, md: 1, xl: 1, xxl: 1 }}
        >
          <Descriptions.Item label="Name">
            {faculty && faculty.facultyName}
          </Descriptions.Item>
          {/* <Descriptions.Item label="Department">
              Department of Computer Science and Engineering
            </Descriptions.Item> */}
          <Descriptions.Item label="Class">
            {faculty && faculty.className}
          </Descriptions.Item>
        </Descriptions>

        {/* Representative Info */}
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            fontFamily: "DM Serif Display",
            marginTop: 20,
          }}
        >
          Representative Info
        </h1>
        <Button
          type="primary"
          style={{
            margin: "20px 0",
            paddingTop: 20,
            paddingBottom: 20,
            paddingRight: 30,
            paddingLeft: 30,
            fontWeight: 500,
          }}
          onClick={() => setRepModal(true)}
          disabled={
            faculty && faculty.representatives.length >= 2 ? true : false
          }
          className="custom-login-btn"
        >
          Add Representative
        </Button>

        {faculty && (
          <FacultyRepresentatives
            faculty={faculty}
            fetchFacultyData={fetchFacultyData}
            openNotificationWithIcon={openNotificationWithIcon}
          />
        )}

        <Modal
          title="Add a representative"
          open={repModal}
          onCancel={() => setRepModal(false)}
          onOk={handleAddRep}
          okText="Add"
        >
          <label>Name</label>
          <Input value={repName} onChange={(e) => setRepName(e.target.value)} />
          <label>Roll No</label>
          <Input value={rollNo} onChange={(e) => setRollNo(e.target.value)} />
          <label>User ID</label>
          <Input value={userId} onChange={(e) => setUserId(e.target.value)} />
          <label>Password</label>
          <Input.Password
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Modal>

        {/* Classroom Info */}
        <h1
          style={{
            marginTop: 20,
            fontSize: 22,
            fontWeight: 700,
            fontFamily: "DM Serif Display",
          }}
        >
          Classroom Info
        </h1>
        <Button
          type="primary"
          style={{
            margin: "20px 0",
            paddingTop: 20,
            paddingBottom: 20,
            paddingRight: 30,
            paddingLeft: 30,
            fontWeight: 500,
          }}
          onClick={() => setClassModal(true)}
          disabled={classData ? true : false}
          className="custom-login-btn"
        >
          Add Classroom
        </Button>
        {classData && (
          <Card
            key={faculty.classId}
            title="Classroom"
            variant="borderless"
            styles={{
              title: {
                fontFamily: "DM Serif Display",
              },
            }}
          >
            <Descriptions column={{ xs: 1, sm: 1, md: 1, xl: 1, xxl: 1 }}>
              <Descriptions.Item label="Building Name">
                {classData.room.buildingName}
              </Descriptions.Item>
              <Descriptions.Item label="Room No">
                {classData.room.roomNo}
              </Descriptions.Item>
              <Descriptions.Item label="Capacity">
                {classData.room.capacity}
              </Descriptions.Item>
              <Descriptions.Item label="Projector">
                {classData.room.projector ? "Available" : "Not Available"}
              </Descriptions.Item>
            </Descriptions>
            <Button
              danger
              style={{ marginTop: 16 }}
              onClick={() => {
                const token = localStorage.getItem("jwt");
                if (!token) {
                  navigate("/login", { replace: true });
                  return;
                }
                const bookingId = classData.id;
                axios
                  .delete(
                    `http://localhost:8080/api/booking/faculty/${bookingId}`,
                    {
                      headers: {
                        Authorization: `Bearer ${token}`,
                      },
                    }
                  )
                  .then((d) => {
                    openNotificationWithIcon(
                      "success",
                      "Success",
                      "Classroom deleted successfully"
                    );
                    fetchFacultyData();
                  })
                  .catch((e) =>
                    openNotificationWithIcon(
                      "error",
                      "Error",
                      "Failed to delete classroom"
                    )
                  );
              }}
              className="custom-delete-btn"
            >
              Delete
            </Button>
          </Card>
        )}
        <div>
          <h1
            className="font-dm text-black mt-10 mb-5 font-bold"
            style={{
              fontSize: 22,
            }}
          >
            Assess Period Booking
          </h1>
          <Button
            type="primary"
            style={{
              marginBottom: 10,
              paddingTop: 20,
              paddingBottom: 20,
              paddingRight: 30,
              paddingLeft: 30,
              fontWeight: 500,
            }}
            disabled={faculty && faculty.assess ? true : false}
            onClick={() => setAssessPeriodModal(true)}
            //disabled={classData ? true : false}
            className="custom-login-btn"
          >
            Add Assess Period
          </Button>
          {faculty && faculty.assess && (
            <Card
              key={faculty.classId}
              title="Assess Period Booking Allowance"
              variant="borderless"
              styles={{
                title: {
                  fontFamily: "DM Serif Display",
                },
              }}
            >
              <Descriptions column={{ xs: 1, sm: 1, md: 1, xl: 1, xxl: 1 }}>
                <Descriptions.Item label="From Date">
                  {faculty.fromDate}
                </Descriptions.Item>
                <Descriptions.Item label="To Date">
                  {faculty.toDate}
                </Descriptions.Item>
                <Descriptions.Item label="Periods">
                  {faculty.periods.join(", ")}
                </Descriptions.Item>
              </Descriptions>
              <Button
                style={{ marginTop: 16 }}
                onClick={() => {
                  const token = localStorage.getItem("jwt");
                  if (!token) {
                    navigate("/login", { replace: true });
                    return;
                  }

                  axios
                    .delete(
                      `http://localhost:8080/api/booking/faculty/assess`,
                      {
                        headers: {
                          Authorization: `Bearer ${token}`,
                        },
                      }
                    )
                    .then((d) => {
                      openNotificationWithIcon(
                        "success",
                        "Success",
                        "Assess period booking allowance deleted successfully!"
                      );
                      fetchFacultyData();
                    })
                    .catch((e) =>
                      openNotificationWithIcon(
                        "error",
                        "Error",
                        "Failed to delete assess period booking allowance."
                      )
                    );
                }}
                className="custom-delete-btn"
              >
                Delete
              </Button>
            </Card>
          )}
        </div>

        <Modal
          title="Add classroom"
          open={classModal}
          onCancel={() => setClassModal(false)}
          onOk={handleAddClassroom}
          okText="Add"
        >
          <label>Select Building</label>
          <Select
            placeholder="Select Building"
            value={selectedBuilding || undefined}
            onChange={(val) => setSelectedBuilding(val)}
            options={[
              { label: "Red Building", value: "rb" },
              { label: "Knowledge Park", value: "kp" },
            ]}
            style={{ width: "100%", marginBottom: 15 }}
          />
          <label>Select Room</label>
          <Select
            placeholder="Select Room"
            value={selectedRoom || undefined}
            onChange={(val) => setSelectedRoom(val)}
            options={roomsList.map((r) => ({
              label: r.roomNo,
              value: r.roomId,
            }))}
            style={{ width: "100%", marginBottom: 15 }}
          />

          {selectedRoomInfo && (
            <Descriptions bordered column={1} style={{ marginTop: 20 }}>
              <Descriptions.Item label="Building">
                {selectedRoomInfo.buildingName}
              </Descriptions.Item>
              <Descriptions.Item label="Room No">
                {selectedRoomInfo.roomNo}
              </Descriptions.Item>
              <Descriptions.Item label="Capacity">
                {selectedRoomInfo.capacity}
              </Descriptions.Item>
              <Descriptions.Item label="Projector">
                {selectedRoomInfo.projector ? "Available" : "Not Available"}
              </Descriptions.Item>
            </Descriptions>
          )}
        </Modal>
        <Modal
          title="Add Assess Period Booking Allowance"
          open={assessPeriodModal}
          onCancel={() => setAssessPeriodModal(false)}
          onOk={handleAddAssessPeriodBookingAllowance}
          okText="Add"
        >
          <DatePicker
            title="From Date"
            placeholder="Select from date"
            onChange={(date, dateString) => setFromDate(dateString)}
            style={{ marginBottom: 10, display: "block" }}
          />
          <DatePicker
            title="To Date"
            placeholder="Select to date"
            onChange={(date, dateString) => setToDate(dateString)}
            style={{ marginBottom: 10, display: "block" }}
          />
          <div className="block">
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
        </Modal>
      </div>
    </Context.Provider>
  );
};
