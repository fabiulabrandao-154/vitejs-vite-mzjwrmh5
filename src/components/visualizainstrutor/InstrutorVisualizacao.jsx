import React, { useEffect, useState } from "react";
import { Card, Descriptions, Button, Spin, Popconfirm, message } from "antd";
import { useParams, useNavigate } from "react-router-dom";

import InstrutorDAO from "../../objetos/dao/instrutorDAO";

export default function InstrutorVisualizacao() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [instrutor, setInstrutor] = useState(null);
  const [loading, setLoading] = useState(true);

  const instrutorDAO = new InstrutorDAO();

  // ============================================================
  // CARREGAR INFORMAÇÕES DO INSTRUTOR
  // ============================================================
  useEffect(() => {
    async function carregar() {
      setLoading(true);

      try {
        const encontrado = await instrutorDAO.buscarPorId(id);
        setInstrutor(encontrado ?? null);
      } catch (error) {
        console.error("Erro ao carregar instrutor:", error);
        message.error("Erro ao carregar instrutor");
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, [id]);

  // ============================================================
  // EXCLUIR
  // ============================================================
  async function excluirInstrutor() {
    try {
      await instrutorDAO.excluir(id);
      message.success("Instrutor excluído com sucesso!");
      navigate("/listar");
    } catch (error) {
      console.error("Erro ao excluir instrutor:", error);
      message.error("Erro ao excluir instrutor");
    }
  }

  // ============================================================
  // LOADING
  // ============================================================
  if (loading) {
    return (
      <div
        style={{
          maxWidth: 800,
          margin: "24px auto",
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          textAlign: "center",
          minHeight: "300px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  // ============================================================
  // NÃO ENCONTRADO
  // ============================================================
  if (!instrutor) {
    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <h3>Nenhum instrutor encontrado.</h3>
        <Button type="primary" onClick={() => navigate("/listar")}>
          Voltar à lista
        </Button>
      </div>
    );
  }

  // ============================================================
  // RENDERIZAÇÃO PRINCIPAL
  // ============================================================
  return (
    <div
      style={{
        maxWidth: 800,
        margin: "24px auto",
        background: "#fff",
        padding: 24,
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <Card
        title={`Detalhes do Instrutor`}
        bordered={false}
      >
        <Descriptions bordered column={1}>
          <Descriptions.Item label="Nome">{instrutor.nome}</Descriptions.Item>
          <Descriptions.Item label="Especialidade">{instrutor.especialidade}</Descriptions.Item>
          <Descriptions.Item label="E-mail">{instrutor.email}</Descriptions.Item>
          <Descriptions.Item label="CPF">{instrutor.cpf}</Descriptions.Item>

          {/* Telefones */}
          <Descriptions.Item label="Telefones">
            {instrutor.telefones && instrutor.telefones.length > 0
              ? instrutor.telefones
                  .map((t) => `(${t.ddd}) ${t.numero}`)
                  .join(" | ")
              : "Não informado"}
          </Descriptions.Item>

          {/* Endereço */}
          <Descriptions.Item label="Endereço">
            {instrutor.endereco
              ? `${instrutor.endereco.logradouro ?? ""}, ${instrutor.endereco.bairro ?? ""} - ${
                  instrutor.endereco.cidade ?? ""
                }/${instrutor.endereco.uf ?? ""}  
                  CEP: ${instrutor.endereco.cep ?? ""} | Região: ${instrutor.endereco.regiao ?? ""}`
              : "Não informado"}
          </Descriptions.Item>
        </Descriptions>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Button
            type="primary"
            onClick={() => navigate(`/cadastrar/${instrutor.id}`)}
            style={{ marginRight: 12 }}
          >
            Editar
          </Button>

          <Popconfirm
            title="Excluir instrutor?"
            description="Deseja realmente excluir este instrutor?"
            onConfirm={excluirInstrutor}
            okText="Sim"
            cancelText="Não"
          >
            <Button danger style={{ marginRight: 12 }}>
              Excluir
            </Button>
          </Popconfirm>

          <Button onClick={() => navigate("/listar")}>
            Voltar
          </Button>
        </div>
      </Card>
    </div>
  );
}