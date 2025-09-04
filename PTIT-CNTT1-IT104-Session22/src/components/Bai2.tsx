import React from "react";
import { Input, Space } from "antd";

const Bai2: React.FC = () => {
  return (
    <Space direction="vertical" style={{ width: "30%" }}>
      <Input size="large" placeholder="Input cỡ lớn" />

      <Input placeholder="Input cỡ trung bình" />

      <Input size="small" placeholder="Input cỡ bé" />
    </Space>
  );
};

export default Bai2;
