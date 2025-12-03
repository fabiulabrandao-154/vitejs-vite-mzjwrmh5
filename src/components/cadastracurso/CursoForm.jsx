import React, { useState, useEffect } from "react";
import { Form, Input, InputNumber, Button, message, Spin, Select, Switch } from "antd";
import { useParams, useNavigate } from "react-router-dom";

import CursoDAO from "../../objetos/dao/cursoDAO";
import InstrutorDAO from "../../objetos/dao/instrutorDAO";
import Curso from "../../objetos/cursos/Curso";

const { TextArea } = Input;

export default function CursoForm() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false);
  const [instrutores, setInstrutores] = useState([]);

  const cursoDAO = new CursoDAO();
  const instrutorDAO = new InstrutorDAO();

  useEffect(() => {
    async function carregarDados() {
      setLoading(true);

      try {
        const listaInstrutores = await instrutorDAO.listarTodos();
        setInstrutores(listaInstrutores);

        if (id) {
          setEditando(true);
          const curso = await cursoDAO.buscarPorId(id);

          if (!curso) {
            message.error("Curso não encontrado!");
            navigate("/listar/cursos");
            return;
          }

          window.scrollTo({ top: 0, behavior: "smooth" });

          form.setFieldsValue({
            titulo: curso.titulo,
            descricao: curso.descricao,
            cargaHoraria: curso.cargaHoraria,
            online: curso.online,
            instrutorId: curso.instrutorId,
          });
        } else {
          setEditando(false);
          form.resetFields();
        }
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        message.error("Erro ao carregar dados");
      } finally {
        setLoading(false);
      }
    }

    carregarDados();
  }, [id]);

  async function onFinish(values) {
    try {
      setLoading(true);

      const curso = new Curso();
      curso.setTitulo(values.titulo);
      curso.setDescricao(values.descricao);
      curso.setCargaHoraria(values.cargaHoraria);
      curso.setOnline(values.online || false);
      if (values.instrutorId) {
        curso.setInstrutorId(values.instrutorId);
      }

      if (editando && id) {
        await cursoDAO.atualizar(id, curso);
        message.success("Curso atualizado com sucesso!");
      } else {
        await cursoDAO.salvar(curso);
        message.success("Curso cadastrado com sucesso!");
      }

      navigate("/listar/cursos");
    } catch (err) {
      console.error("Erro ao salvar curso:", err);
      message.error("Erro ao salvar curso.");
    } finally {
      setLoading(false);
    }
  }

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
        {editando ? "Editar Curso" : "Cadastrar Curso"}
      </h2>

      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Form.Item
          label="Título"
          name="titulo"
          rules={[{ required: true, message: "Informe o título do curso" }]}
        >
          <Input placeholder="Ex: Treinamento Funcional Avançado" />
        </Form.Item>

        <Form.Item label="Descrição" name="descricao">
          <TextArea
            rows={4}
            placeholder="Descreva o conteúdo e objetivos do curso..."
          />
        </Form.Item>

        <Form.Item
          label="Carga Horária (horas)"
          name="cargaHoraria"
          rules={[
            { required: true, message: "Informe a carga horária" },
            { type: "number", min: 1, message: "Deve ser maior que zero" },
          ]}
        >
          <InputNumber
            min={1}
            style={{ width: "100%" }}
            placeholder="Ex: 40"
          />
        </Form.Item>

        <Form.Item
          label="Curso Online"
          name="online"
          valuePropName="checked"
          initialValue={false}
        >
          <Switch />
        </Form.Item>

        <Form.Item label="Instrutor Responsável" name="instrutorId">
          <Select
            placeholder="Selecione um instrutor"
            allowClear
            showSearch
            optionFilterProp="children"
          >
            {instrutores.map((instrutor) => (
              <Select.Option key={instrutor.id} value={instrutor.id}>
                {instrutor.nome} - {instrutor.especialidade}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Button type="primary" htmlType="submit" block>
          {editando ? "Salvar Alterações" : "Cadastrar Curso"}
        </Button>

        {editando && (
          <Button
            style={{ marginTop: 10 }}
            block
            onClick={() => navigate("/listar/cursos")}
          >
            Cancelar
          </Button>
        )}
      </Form>
    </div>
  );
}
