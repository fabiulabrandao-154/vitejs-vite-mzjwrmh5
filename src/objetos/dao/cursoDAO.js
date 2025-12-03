import { supabase } from "../../lib/supabase.js";

export default class CursoDAO {
  async listarTodos(filtroOnline = null) {
    try {
      let query = supabase
        .from("cursos")
        .select(`
          *,
          instrutor:instrutores(id, nome, especialidade)
        `)
        .order("titulo", { ascending: true });

      if (filtroOnline !== null && filtroOnline !== "") {
        query = query.eq("online", filtroOnline);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data.map((row) => ({
        id: row.id,
        titulo: row.titulo,
        descricao: row.descricao,
        cargaHoraria: row.carga_horaria,
        online: row.online,
        instrutorId: row.instrutor_id,
        instrutor: row.instrutor
          ? {
              id: row.instrutor.id,
              nome: row.instrutor.nome,
              especialidade: row.instrutor.especialidade,
            }
          : null,
      }));
    } catch (error) {
      console.error("Erro ao listar cursos:", error);
      throw error;
    }
  }

  async buscarPorId(id) {
    try {
      const { data, error } = await supabase
        .from("cursos")
        .select(`
          *,
          instrutor:instrutores(id, nome, especialidade)
        `)
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      if (!data) return null;

      return {
        id: data.id,
        titulo: data.titulo,
        descricao: data.descricao,
        cargaHoraria: data.carga_horaria,
        online: data.online,
        instrutorId: data.instrutor_id,
        instrutor: data.instrutor
          ? {
              id: data.instrutor.id,
              nome: data.instrutor.nome,
              especialidade: data.instrutor.especialidade,
            }
          : null,
      };
    } catch (error) {
      console.error("Erro ao buscar curso:", error);
      throw error;
    }
  }

  async salvar(curso) {
    try {
      const dados = {
        titulo: curso.getTitulo(),
        descricao: curso.getDescricao() || null,
        carga_horaria: curso.getCargaHoraria(),
        online: curso.getOnline() || false,
        instrutor_id: curso.getInstrutorId() || null,
      };

      const { data, error } = await supabase
        .from("cursos")
        .insert([dados])
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error("Erro ao salvar curso:", error);
      throw error;
    }
  }

  async atualizar(id, curso) {
    try {
      const dados = {
        titulo: curso.getTitulo(),
        descricao: curso.getDescricao() || null,
        carga_horaria: curso.getCargaHoraria(),
        online: curso.getOnline() || false,
        instrutor_id: curso.getInstrutorId() || null,
      };

      const { data, error } = await supabase
        .from("cursos")
        .update(dados)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error("Erro ao atualizar curso:", error);
      throw error;
    }
  }

  async excluir(id) {
    try {
      const { error } = await supabase.from("cursos").delete().eq("id", id);

      if (error) throw error;

      return true;
    } catch (error) {
      console.error("Erro ao excluir curso:", error);
      throw error;
    }
  }
}
