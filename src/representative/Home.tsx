import {
  Button,
  Card,
  Descriptions,
  Flex,
  Input,
  Layout,
  Modal,
  notification,
  Select,
} from "antd";

import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderComponent from "../faculty/components/HeaderComponent";
import axios from "axios";

type NotificationType = "success" | "info" | "warning" | "error";

const Context = React.createContext({ name: "Default" });

export const Home = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any>();
  const [bookingData, setBookingData] = useState<any>();
  const contextValue = useMemo(() => ({ name: "Ant Design" }), []);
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

  const deleteBooking = (id: number) => {
    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    axios
      .delete(`http://localhost:8080/api/booking/rep/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((d) => {
        openNotificationWithIcon(
          "success",
          "Success",
          "Booking deleted successfully!"
        );
      })
      .catch((err) => {
        openNotificationWithIcon(
          "error",
          "Error",
          "Error occured when deleting booking"
        );
      });
    getHomePageData();
  };
  const getHomePageData = () => {
    const token = localStorage.getItem("jwt");
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    axios
      .get("http://localhost:8080/api/rep/token", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((d) => {
        setData(d.data);
        axios
          .get(
            `http://localhost:8080/api/booking/rep/${d.data.classes.classId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          )
          .then((dt) => {
            setBookingData(dt.data);
            console.log(dt.data);
          });
      })
      .catch((e) => console.log(e));
  };
  useEffect(() => {
    getHomePageData();
  }, []);

  return (
    <Context.Provider value={contextValue}>
      {contextHolder}
      <HeaderComponent avatar={data && data.name} />

      <div
        style={{
          marginTop: 30,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            paddingRight: 40,
            paddingLeft: 40,
          }}
        >
          <Descriptions
            title="Representative Info"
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
            column={{
              xs: 1,
              sm: 1,
              md: 1,
              xl: 1,
              xxl: 1,
            }}
          >
            <Descriptions.Item label="Name">
              {data && data.name}
            </Descriptions.Item>
            <Descriptions.Item label="Roll No">
              {data && data.rollNo}
            </Descriptions.Item>
            <Descriptions.Item label="Class">
              {data && data.classes.className}
            </Descriptions.Item>
            <Descriptions.Item label="Faculty Advisor">
              {data && data.facultyAdvisor.facultyName}
            </Descriptions.Item>
          </Descriptions>
          <Flex vertical>
            <div>
              <h1
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  fontFamily: "DM Serif Display",
                  marginTop: 20,
                }}
              >
                Bookings Info
              </h1>

              <Button
                type="primary"
                style={{
                  marginTop: 20,
                  marginBottom: 20,
                  paddingTop: 20,
                  paddingBottom: 20,
                  paddingRight: 30,
                  paddingLeft: 30,
                  fontWeight: 500,
                }}
                className="custom-login-btn"
                onClick={() =>
                  navigate(
                    `/rep/bookings/${data.userId}/${data.classes.classId}`
                  )
                }
              >
                Add Booking
              </Button>
              <Flex
                style={{
                  marginBottom: 20,
                  marginTop: 10,
                }}
                wrap
              >
                {bookingData &&
                  bookingData.map((bd: any) => {
                    return (
                      <Card
                        title="Booking"
                        style={{
                          maxWidth: "33%",
                          marginBottom: 20,
                          marginRight: 20,
                        }}
                        styles={{
                          title: {
                            fontFamily: "DM Serif Display",
                          },
                        }}
                      >
                        <Descriptions
                          column={{
                            xs: 1,
                            sm: 1,
                            md: 1,
                            xl: 1,
                            xxl: 1,
                          }}
                        >
                          <Descriptions.Item label="Building">
                            {bd.room.buildingName}
                          </Descriptions.Item>
                          <Descriptions.Item label="Room No">
                            {bd.room.roomNo}
                          </Descriptions.Item>
                          <Descriptions.Item label="Capacity">
                            {bd.capacity}
                          </Descriptions.Item>
                          <Descriptions.Item label="Date">
                            {bd.date}
                          </Descriptions.Item>
                          <Descriptions.Item label="Periods">
                            {bd.periods.join(", ")}
                          </Descriptions.Item>
                        </Descriptions>
                        <Button
                          danger
                          variant="solid"
                          style={{
                            marginTop: 20,
                          }}
                          onClick={() => deleteBooking(bd.id)}
                          className="custom-delete-btn"
                        >
                          Delete
                        </Button>
                      </Card>
                    );
                  })}
              </Flex>
            </div>
          </Flex>
        </div>
      </div>
    </Context.Provider>
  );
};
