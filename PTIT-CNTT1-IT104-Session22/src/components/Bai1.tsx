import React from "react";
import { Button } from "antd";

const Bai1: React.FC = () => {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <Button type="primary">Lưu</Button>

      <Button type="default" style={{backgroundColor: "silver"}}>Hủy</Button>

      <Button
        type="primary"
        style={{ backgroundColor: "#2e7d32", borderColor: "#2e7d32" }}
      >
        Thành công
      </Button>

      <Button
        type="primary"
        style={{
          backgroundColor: "#fdd835",
          borderColor: "#fdd835",
          color: "#000",
        }}
      >
        Cảnh báo
      </Button>

      <Button danger style={{backgroundColor: "red", color: "white"}}>Báo lỗi</Button>

      <Button
        type="primary"
        style={{
          backgroundColor: "#4dd0e1",
          borderColor: "#4dd0e1",
          color: "#000",
        }}
      >
        Thông tin
      </Button>

      <a href="#" style={{ alignSelf: "center", textDecoration: "underline", color: "blue"}}>Đường dẫn</a>
    </div>
  );
};

export default Bai1;
