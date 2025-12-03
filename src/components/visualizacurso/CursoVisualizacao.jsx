import React, { useEffect, useState } from "react";
import {
  Card,
  Descriptions,
  Button,
  Spin,
  Popconfirm,
  message,
  Tag,
} from "antd";
import { useParams, useNavigate } from "react-router-dom";

import CursoDAO from "../../objetos/dao/cursoDAO";

export default function CursoVisualizacao() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [curso, setCurso] = useState(null);
  const [loading, setLoading] = useState(true);

  const cursoDAO = new CursoDAO();

  useEffect(() => {
    async function carregar() {
      setLoading(true);

      try {
        const encontrado = await cursoDAO.buscarPorId(id);
        setCurso(encontrado ?? null);
      } catch (error) {
        console.error("Erro ao carregar curso:", error);
        message.error("Erro ao carregar curso");
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, [id]);

  async function excluirCurso() {
    try {
      await cursoDAO.excluir(id);
      message.success("Curso excluído com sucesso!");
      navigate("/listar/cursos");
    } catch (error) {
      console.error("Erro ao excluir curso:", error);
      message.error("Erro ao excluir curso");
    }
  }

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

  if (!curso) {
    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <h3>Nenhum curso encontrado.</h3>
        <Button type="primary" onClick={() => navigate("/listar/cursos")}>
          Voltar à lista
        </Button>
      </div>
    );
  }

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
      <Card title="Detalhes do Curso" bordered={false}>
        <Descriptions bordered column={1}>
          <Descriptions.Item label="Título">{curso.titulo}</Descriptions.Item>

          <Descriptions.Item label="Descrição">
            {curso.descricao || "Sem descrição"}
          </Descriptions.Item>

          <Descriptions.Item label="Carga Horária">
            {curso.cargaHoraria} horas
          </Descriptions.Item>

          <Descriptions.Item label="Modalidade">
            {curso.online ? (
              <Tag color="blue">Online</Tag>
            ) : (
              <Tag color="green">Presencial</Tag>
            )}
          </Descriptions.Item>

          <Descriptions.Item label="Instrutor">
            {curso.instrutor ? (
              <>
                {curso.instrutor.nome} - {curso.instrutor.especialidade}
              </>
            ) : (
              "Não atribuído"
            )}
          </Descriptions.Item>
        </Descriptions>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Button
            type="primary"
            onClick={() => navigate(`/cadastrar/cursos/${curso.id}`)}
            style={{ marginRight: 12 }}
          >
            Editar
          </Button>

          <Popconfirm
            title="Excluir curso?"
            description="Deseja realmente excluir este curso?"
            onConfirm={excluirCurso}
            okText="Sim"
            cancelText="Não"
          >
            <Button danger style={{ marginRight: 12 }}>
              Excluir
            </Button>
          </Popconfirm>

          <Button onClick={() => navigate("/listar/cursos")}>Voltar</Button>
        </div>
      </Card>
    </div>
  );
}
