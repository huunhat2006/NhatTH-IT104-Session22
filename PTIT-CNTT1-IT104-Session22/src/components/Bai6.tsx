import React from "react";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const Bai6: React.FC = () => {
  const antIconBlue = <LoadingOutlined style={{ fontSize: 48, color: "blue" }} spin />;
  const antIconGray = <LoadingOutlined style={{ fontSize: 48, color: "gray" }} spin />;
  const antIconGreen = <LoadingOutlined style={{ fontSize: 48, color: "green" }} spin />;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, alignItems: "center", marginTop: 50 }}>
      <Spin indicator={antIconBlue} />
      <Spin indicator={antIconGray} />
      <Spin indicator={antIconGreen} />
    </div>
  );
};

export default Bai6;
