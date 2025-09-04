import React from "react";
import { Card, Button } from "antd";
import anh1 from "../assets/Ảnh chụp màn hình 2025-09-04 200303.png"
import anh2 from "../assets/Ảnh chụp màn hình 2025-09-04 200312.png"
const Bai3: React.FC = () => {
  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      <Card
        hoverable
        cover={
          <img
            alt="MacBook Air 2018"
            src= {anh1}
            style={{ height: 200, objectFit: "cover" }}
          />
        }
        style={{ width: 280, borderRadius: 12 }}
      >
        <h3 style={{ textAlign: "center" }}>MacBook Air 2018</h3>
        <p style={{ textAlign: "center" }}>
          The reason I am selling the machine is because it is too much power for what I need
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Button type="primary">Xem chi tiết</Button>
          <span style={{ fontWeight: "bold" }}>30.000.000 đ</span>
        </div>
      </Card>

      <Card
        hoverable
        cover={
          <img
            alt="MacBook Pro 2019"
            src= {anh2}
            style={{ height: 200, objectFit: "cover" }}
          />
        }
        style={{ width: 280, borderRadius: 12 }}
      >
        <h3 style={{ textAlign: "center" }}>MacBook Pro 2019</h3>
        <p style={{ textAlign: "center" }}>
          The reason I am selling the machine is because it is too much power for what I need.
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Button type="primary">Xem chi tiết</Button>
          <span style={{ fontWeight: "bold" }}>30.000.000 đ</span>
        </div>
      </Card>
    </div>
  );
};

export default Bai3;
