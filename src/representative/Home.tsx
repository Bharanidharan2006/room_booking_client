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

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import HeaderComponent from "../faculty/components/HeaderComponent";
import axios from "axios";

const { Header, Content, Footer } = Layout;

export const Home = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<any>();
  const [bookingData, setBookingData] = useState<any>();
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
        notification.success({
          message: "Booking successfully deleted.",
          showProgress: true,
        });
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
    <Layout>
      <HeaderComponent avatar={data && data.name} />
      <Content>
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
                  fontSize: 20,
                  fontWeight: 700,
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
                    fontFamily: "sans-serif",
                    fontSize: 20,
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
                  }}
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
                  }}
                  wrap
                >
                  {bookingData &&
                    bookingData.map((bd: any) => {
                      return (
                        <Card
                          title="Booking"
                          variant="borderless"
                          style={{
                            maxWidth: "33%",
                            marginBottom: 20,
                            marginRight: 20,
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
                              {bd.periods}
                            </Descriptions.Item>
                          </Descriptions>
                          <Button
                            danger
                            variant="solid"
                            style={{
                              marginTop: 20,
                            }}
                            onClick={() => deleteBooking(bd.id)}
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
      </Content>
      <Footer>Room Booking © 2025</Footer>
    </Layout>
  );
};
