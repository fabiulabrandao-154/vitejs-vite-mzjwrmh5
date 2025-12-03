import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { Layout, Menu, Drawer, Button } from "antd";
import {
  UserAddOutlined,
  UnorderedListOutlined,
  BookOutlined,
  MenuOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

function MainLayout() {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  let currentKey = "/cadastrar";
  if (location.pathname.startsWith("/listar/cursos") || location.pathname.startsWith("/visualizar/cursos") || location.pathname.startsWith("/cadastrar/cursos")) {
    currentKey = "/listar/cursos";
  } else if (location.pathname.startsWith("/listar") || location.pathname.startsWith("/visualizar")) {
    currentKey = "/listar";
  } else if (location.pathname.startsWith("/cadastrar")) {
    currentKey = "/cadastrar";
  }

  const menuItems = [
    {
      key: "/cadastrar",
      icon: <UserAddOutlined />,
      label: "Instrutores",
      children: [
        {
          key: "/cadastrar",
          label: <Link to="/cadastrar">Cadastrar</Link>,
        },
        {
          key: "/listar",
          label: <Link to="/listar">Listar</Link>,
        },
      ],
    },
    {
      key: "/listar/cursos",
      icon: <BookOutlined />,
      label: "Cursos",
      children: [
        {
          key: "/cadastrar/cursos",
          label: <Link to="/cadastrar/cursos">Cadastrar</Link>,
        },
        {
          key: "/listar/cursos",
          label: <Link to="/listar/cursos">Listar</Link>,
        },
      ],
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh", background: "#f7f7f7" }}>
      <Header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          width: "100%",
          background: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingInline: 16,
        }}
      >
        <div
          style={{
            fontSize: "1.2rem",
            fontWeight: "600",
            color: "#333",
          }}
        >
          Sistema de Cadastro
        </div>

        {!isMobile && (
          <Menu
            mode="horizontal"
            selectedKeys={[currentKey]}
            items={menuItems}
            style={{
              background: "transparent",
              borderBottom: "none",
              fontWeight: 500,
              flex: 1,
              justifyContent: "flex-end",
            }}
          />
        )}

        {isMobile && (
          <Button
            type="text"
            icon={<MenuOutlined style={{ fontSize: 22 }} />}
            onClick={() => setDrawerVisible(true)}
          />
        )}
      </Header>

      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        bodyStyle={{ padding: 0 }}
      >
        <Menu
          mode="inline"
          selectedKeys={[currentKey]}
          items={menuItems}
          onClick={() => setDrawerVisible(false)}
        />
      </Drawer>

      <Content
        style={{
          padding: "24px",
          background: "#ffffff",
          margin: "24px",
          borderRadius: "8px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        }}
      >
        <Outlet />
      </Content>

      <Footer
        style={{
          textAlign: "center",
          background: "#f7f7f7",
          color: "#555",
        }}
      >
        Sistema de Cadastro de Pessoas ©2025
      </Footer>
    </Layout>
  );
}

export default MainLayout;
