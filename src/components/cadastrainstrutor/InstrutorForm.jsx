import React, { useState, useEffect } from "react";
import { Form, Input, Button, message, Spin } from "antd";
import { useParams, useNavigate } from "react-router-dom";

import InstrutorDAO from "../../objetos/dao/instrutorDAO";
import Instrutor from "../../objetos/pessoas/Instrutor";
import Endereco from "../../objetos/pessoas/Endereco";
import Telefone from "../../objetos/pessoas/Telefone";

export default function InstrutorForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();   // ?id=xx
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false);

  const instrutorDAO = new InstrutorDAO();

  // ============================================================
  // CARREGAR MODO EDIÇÃO
  // ============================================================
  useEffect(() => {
    async function carregarEdicao() {
      if (!id) {
        setEditando(false);
        form.resetFields();
        setLoading(false);
        return;
      }

      setLoading(true);
      setEditando(true);

      try {
        const instrutor = await instrutorDAO.buscarPorId(id);

        if (!instrutor) {
          message.error("Instrutor não encontrado!");
          navigate("/listar");
          return;
        }

        window.scrollTo({ top: 0, behavior: "smooth" });

        const valores = {
          nome: instrutor.nome,
          especialidade: instrutor.especialidade,
          email: instrutor.email,
          cpf: instrutor.cpf,
          endereco: instrutor.endereco?.logradouro || "",
          telefone: instrutor.telefones?.[0]?.numero || "",
        };

        form.setFieldsValue(valores);
      } catch (error) {
        console.error("Erro ao carregar instrutor:", error);
        message.error("Erro ao carregar instrutor");
      } finally {
        setLoading(false);
      }
    }

    carregarEdicao();
  }, [id]);

  // ============================================================
  // SALVAR / ATUALIZAR
  // ============================================================
  async function onFinish(values) {
    try {
      setLoading(true);

      const instrutor = new Instrutor();

      instrutor.setNome(values.nome);
      instrutor.setEspecialidade(values.especialidade);
      instrutor.setEmail(values.email);
      instrutor.setCPF(values.cpf);

      const end = new Endereco();
      end.setLogradouro(values.endereco);
      instrutor.setEndereco(end);

      const tel = new Telefone();
      tel.setNumero(values.telefone);
      instrutor.addTelefone(tel);

      if (editando && id) {
        await instrutorDAO.atualizar(id, instrutor);
        message.success("Instrutor atualizado com sucesso!");
      } else {
        await instrutorDAO.salvar(instrutor);
        message.success("Instrutor cadastrado com sucesso!");
      }

      navigate("/listar");

    } catch (err) {
      console.error("❌ Erro ao salvar instrutor:", err);
      message.error("Erro ao salvar instrutor.");
    } finally {
      setLoading(false);
    }
  }

  // ============================================================
  // SPIN DE CARREGAMENTO
  // ============================================================
  if (loading) {
    return (
      <div
        style={{
          maxWidth: 650,
          margin: "24px auto",
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          textAlign: "center",
          minHeight: "400px",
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
  // RENDER NORMAL
  // ============================================================
  return (
    <div
      style={{
        maxWidth: 650,
        margin: "24px auto",
        background: "#fff",
        padding: 24,
        borderRadius: 8,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        {editando ? "Editar Instrutor" : "Cadastrar Instrutor"}
      </h2>

      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Form.Item
          label="Nome"
          name="nome"
          rules={[{ required: true, message: "Informe o nome" }]}
        >
          <Input placeholder="Nome completo" />
        </Form.Item>

        <Form.Item
          label="Especialidade"
          name="especialidade"
          rules={[{ required: true, message: "Informe a especialidade" }]}
        >
          <Input placeholder="Ex: Musculação, Natação..." />
        </Form.Item>

        <Form.Item
          label="E-mail"
          name="email"
          rules={[
            { required: true, message: "Informe o e-mail" },
            { type: "email", message: "Formato inválido" },
          ]}
        >
          <Input placeholder="email@dominio.com" />
        </Form.Item>

        <Form.Item
          label="CPF"
          name="cpf"
          rules={[{ required: true, message: "Informe o CPF" }]}
        >
          <Input placeholder="000.000.000-00" />
        </Form.Item>

        <Form.Item
          label="Telefone"
          name="telefone"
          rules={[{ required: true, message: "Informe o telefone" }]}
        >
          <Input placeholder="(XX) XXXXX-XXXX" />
        </Form.Item>

        <Form.Item
          label="Endereço"
          name="endereco"
          rules={[{ required: true, message: "Informe o endereço" }]}
        >
          <Input placeholder="Rua, número, complemento" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          {editando ? "Salvar Alterações" : "Cadastrar Instrutor"}
        </Button>

        {editando && (
          <Button style={{ marginTop: 10 }} block onClick={() => navigate("/listar")}>
            Cancelar
          </Button>
        )}
      </Form>
    </div>
  );
}
