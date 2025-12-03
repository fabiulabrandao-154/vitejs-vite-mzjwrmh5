import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Space,
  Popconfirm,
  message,
  Input,
  Spin
} from "antd";
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import InstrutorDAO from "../../objetos/dao/instrutorDAO";

export default function InstrutorList() {
  const navigate = useNavigate();
  const instrutorDAO = new InstrutorDAO();

  const [filtroNome, setFiltroNome] = useState("");
  const [filtroEspecialidade, setFiltroEspecialidade] = useState("");
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(true);

  async function carregarLista() {
    setLoading(true);

    try {
      const lista = await instrutorDAO.listarTodos(filtroEspecialidade);

      const filtrados = lista.filter((i) =>
        i.nome?.toLowerCase().includes(filtroNome.toLowerCase())
      );

      setDados(filtrados);
    } catch (error) {
      console.error("Erro ao carregar lista:", error);
      message.error("Erro ao carregar lista de instrutores");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarLista();
  }, [filtroNome, filtroEspecialidade]);

  async function excluirInstrutor(id) {
    try {
      await instrutorDAO.excluir(id);
      message.success("Instrutor excluído com sucesso!");
      carregarLista();
    } catch (error) {
      console.error("Erro ao excluir instrutor:", error);
      message.error("Erro ao excluir instrutor");
    }
  }

  // ============================================================
  // DEFINIÇÃO DAS COLUNAS
  // ============================================================
  const colunas = [
    { title: "Nome", dataIndex: "nome", key: "nome" },
    { title: "Especialidade", dataIndex: "especialidade", key: "especialidade" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "CPF",
      dataIndex: "cpf",
      key: "cpf",
      width: 160,
    },
    {
      title: "Telefone",
      key: "telefone",
      render: (_, record) => {
        if (Array.isArray(record.telefones) && record.telefones.length > 0) {
          const tel = record.telefones[0];
          return `(${tel.ddd}) ${tel.numero}`;
        }
        return "-";
      }
    },
    {
      title: "Ações",
      key: "acoes",
      width: 180,
      render: (_, record) => (
        <Space>
          <Button
            icon={<EyeOutlined />}
            onClick={() => navigate(`/visualizar/${record.id}`)}
          />

          <Button
            icon={<EditOutlined />}
            onClick={() => navigate(`/cadastrar/${record.id}`)}
          />

          <Popconfirm
            title="Excluir instrutor?"
            description="Tem certeza que deseja excluir este instrutor?"
            onConfirm={() => excluirInstrutor(record.id)}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "24px auto",
        background: "#fff",
        padding: 24,
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Listagem de Instrutores
      </h2>

      <Space style={{ marginBottom: 20, flexWrap: "wrap" }}>
        <Input
          placeholder="Filtrar por nome"
          value={filtroNome}
          onChange={(e) => setFiltroNome(e.target.value)}
          allowClear
          style={{ width: 250 }}
        />

        <Input
          placeholder="Filtrar por especialidade"
          value={filtroEspecialidade}
          onChange={(e) => setFiltroEspecialidade(e.target.value)}
          allowClear
          style={{ width: 250 }}
        />

        <Button type="primary" onClick={carregarLista}>
          Atualizar
        </Button>

        <Button type="default" onClick={() => navigate("/cadastrar")}>
          Novo Instrutor
        </Button>
      </Space>

      {/* SPINNER DE CARREGAMENTO */}
      {loading ? (
        <div style={{ textAlign: "center", marginTop: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <Table
          dataSource={dados}
          columns={colunas}
          rowKey="id"
          pagination={{ pageSize: 8 }}
        />
      )}
    </div>
  );
}
