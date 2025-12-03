import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Popconfirm,
  message,
  Input,
  Spin,
  Select,
  Tag,
} from "antd";
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import CursoDAO from "../../objetos/dao/cursoDAO";

export default function CursoList() {
  const navigate = useNavigate();
  const cursoDAO = new CursoDAO();

  const [filtroTitulo, setFiltroTitulo] = useState("");
  const [filtroOnline, setFiltroOnline] = useState("");
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarLista() {
    setLoading(true);

    try {
      const onlineFilter = filtroOnline === "" ? null : filtroOnline === "true";
      const lista = await cursoDAO.listarTodos(onlineFilter);

      const filtrados = lista.filter((c) =>
        c.titulo?.toLowerCase().includes(filtroTitulo.toLowerCase())
      );

      setDados(filtrados);
    } catch (error) {
      console.error("Erro ao carregar lista:", error);
      message.error("Erro ao carregar lista de cursos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarLista();
  }, [filtroTitulo, filtroOnline]);

  async function excluirCurso(id) {
    try {
      await cursoDAO.excluir(id);
      message.success("Curso excluído com sucesso!");
      carregarLista();
    } catch (error) {
      console.error("Erro ao excluir curso:", error);
      message.error("Erro ao excluir curso");
    }
  }

  const colunas = [
    { title: "Título", dataIndex: "titulo", key: "titulo" },
    {
      title: "Carga Horária",
      dataIndex: "cargaHoraria",
      key: "cargaHoraria",
      width: 140,
      render: (valor) => `${valor}h`,
    },
    {
      title: "Online",
      dataIndex: "online",
      key: "online",
      width: 100,
      render: (online) =>
        online ? (
          <Tag color="blue">Online</Tag>
        ) : (
          <Tag color="green">Presencial</Tag>
        ),
    },
    {
      title: "Instrutor",
      key: "instrutor",
      render: (_, record) => record.instrutor?.nome || "-",
    },
    {
      title: "Ações",
      key: "acoes",
      width: 180,
      render: (_, record) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            onClick={() => navigate(`/visualizar/cursos/${record.id}`)}
          />

          <Button
            icon={<EditOutlined />}
            onClick={() => navigate(`/cadastrar/cursos/${record.id}`)}
          />

          <Popconfirm
            title="Excluir curso?"
            description="Tem certeza que deseja excluir este curso?"
            onConfirm={() => excluirCurso(record.id)}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        maxWidth: 1100,
        margin: "24px auto",
        background: "#fff",
        padding: 24,
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Listagem de Cursos
      </h2>

      <Space style={{ marginBottom: 20, flexWrap: "wrap" }}>
        <Input
          placeholder="Filtrar por título"
          value={filtroTitulo}
          onChange={(e) => setFiltroTitulo(e.target.value)}
          allowClear
          style={{ width: 250 }}
        />

        <Select
          placeholder="Filtrar por modalidade"
          value={filtroOnline}
          onChange={setFiltroOnline}
          allowClear
          style={{ width: 200 }}
        >
          <Select.Option value="">Todos</Select.Option>
          <Select.Option value="true">Online</Select.Option>
          <Select.Option value="false">Presencial</Select.Option>
        </Select>

        <Button type="primary" onClick={carregarLista}>
          Atualizar
        </Button>

        <Button type="default" onClick={() => navigate("/cadastrar/cursos")}>
          Novo Curso
        </Button>
      </Space>

      {loading ? (
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <Table
          dataSource={dados}
          columns={colunas}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      )}
    </div>
  );
}
