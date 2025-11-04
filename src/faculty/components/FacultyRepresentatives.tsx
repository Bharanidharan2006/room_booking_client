import React from "react";
import { Card, Descriptions, Button, Flex } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface RepresentativeDTO {
  repId: number;
  repName: string;
  userId: string;
  rollNo: number;
}

interface FacultyAdvisorDTO {
  facultyId: number;
  facultyName: string;
  userId: string;
  classId: number;
  className: string;
  representatives: RepresentativeDTO[];
}

type Props = {
  faculty: FacultyAdvisorDTO;
  fetchFacultyData: () => void;
  openNotificationWithIcon: (
    type: any,
    message: string,
    description: string
  ) => void;
};

const FacultyRepresentatives: React.FC<Props> = ({
  faculty,
  fetchFacultyData,
  openNotificationWithIcon,
}) => {
  const navigate = useNavigate();
  return (
    <Flex vertical style={{ gap: 16 }}>
      {faculty.representatives.map((rep) => (
        <Card
          key={rep.repId}
          title="Representative"
          variant="borderless"
          styles={{
            title: {
              fontFamily: "DM Serif Display",
            },
          }}
        >
          <Descriptions column={{ xs: 1, sm: 1, md: 1, xl: 1, xxl: 1 }}>
            <Descriptions.Item label="Name">{rep.repName}</Descriptions.Item>
            <Descriptions.Item label="Roll No">{rep.rollNo}</Descriptions.Item>
            <Descriptions.Item label="User ID">{rep.userId}</Descriptions.Item>
          </Descriptions>
          <Button
            danger
            style={{ marginTop: 16 }}
            onClick={() => {
              const token = localStorage.getItem("jwt");
              if (!token) {
                navigate("/login", { replace: true });
              }

              axios
                .delete(`http://localhost:8080/api/faculty/rep/${rep.userId}`, {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                })
                .then((d) => {
                  fetchFacultyData();
                  openNotificationWithIcon(
                    "success",
                    "Success",
                    "Representative deleted successfully"
                  );
                })
                .catch((e) =>
                  openNotificationWithIcon(
                    "error",
                    "Error",
                    "Failed to delete representative."
                  )
                );
            }}
            className="custom-delete-btn"
          >
            Delete
          </Button>
        </Card>
      ))}
    </Flex>
  );
};

export default FacultyRepresentatives;
