import { supabase } from "../../lib/supabase.js";

export default class InstrutorDAO {
  async carregarLista() {
    return true;
  }

  listar() {
    return [];
  }

  async listarTodos(filtroEspecialidade = "") {
    try {
      let query = supabase
        .from("instrutores")
        .select("*")
        .order("nome", { ascending: true });

      if (filtroEspecialidade) {
        query = query.ilike("especialidade", `%${filtroEspecialidade}%`);
      }

      const { data, error } = await query;

      if (error) throw error;

      return data.map((row) => ({
        id: row.id,
        nome: row.nome,
        email: row.email,
        cpf: row.cpf,
        especialidade: row.especialidade,
        telefones: row.telefone_numero
          ? [
              {
                ddd: row.telefone_ddd || "",
                numero: row.telefone_numero,
              },
            ]
          : [],
        endereco: row.endereco_logradouro
          ? {
              cep: row.endereco_cep || "",
              logradouro: row.endereco_logradouro,
              bairro: row.endereco_bairro || "",
              cidade: row.endereco_cidade || "",
              uf: row.endereco_uf || "",
              regiao: row.endereco_regiao || "",
            }
          : null,
      }));
    } catch (error) {
      console.error("Erro ao listar instrutores:", error);
      throw error;
    }
  }

  async buscarPorId(id) {
    try {
      const { data, error } = await supabase
        .from("instrutores")
        .select("*")
        .eq("id", id)
        .maybeSingle();

      if (error) throw error;
      if (!data) return null;

      return {
        id: data.id,
        nome: data.nome,
        email: data.email,
        cpf: data.cpf,
        especialidade: data.especialidade,
        telefones: data.telefone_numero
          ? [
              {
                ddd: data.telefone_ddd || "",
                numero: data.telefone_numero,
              },
            ]
          : [],
        endereco: data.endereco_logradouro
          ? {
              cep: data.endereco_cep || "",
              logradouro: data.endereco_logradouro,
              bairro: data.endereco_bairro || "",
              cidade: data.endereco_cidade || "",
              uf: data.endereco_uf || "",
              regiao: data.endereco_regiao || "",
            }
          : null,
      };
    } catch (error) {
      console.error("Erro ao buscar instrutor:", error);
      throw error;
    }
  }

  async salvar(instrutor) {
    try {
      const telefone = instrutor.getTelefones?.()?.[0];
      const endereco = instrutor.getEndereco?.();

      const dados = {
        nome: instrutor.getNome(),
        email: instrutor.getEmail(),
        cpf: instrutor.getCPF(),
        especialidade: instrutor.getEspecialidade(),
        telefone_ddd: telefone?.getDdd?.() || null,
        telefone_numero: telefone?.getNumero?.() || null,
        endereco_cep: endereco?.getCep?.() || null,
        endereco_logradouro: endereco?.getLogradouro?.() || null,
        endereco_bairro: endereco?.getBairro?.() || null,
        endereco_cidade: endereco?.getCidade?.() || null,
        endereco_uf: endereco?.getUf?.() || null,
        endereco_regiao: endereco?.getRegiao?.() || null,
      };

      const { data, error } = await supabase
        .from("instrutores")
        .insert([dados])
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error("Erro ao salvar instrutor:", error);
      throw error;
    }
  }

  async atualizar(id, instrutor) {
    try {
      const telefone = instrutor.getTelefones?.()?.[0];
      const endereco = instrutor.getEndereco?.();

      const dados = {
        nome: instrutor.getNome(),
        email: instrutor.getEmail(),
        cpf: instrutor.getCPF(),
        especialidade: instrutor.getEspecialidade(),
        telefone_ddd: telefone?.getDdd?.() || null,
        telefone_numero: telefone?.getNumero?.() || null,
        endereco_cep: endereco?.getCep?.() || null,
        endereco_logradouro: endereco?.getLogradouro?.() || null,
        endereco_bairro: endereco?.getBairro?.() || null,
        endereco_cidade: endereco?.getCidade?.() || null,
        endereco_uf: endereco?.getUf?.() || null,
        endereco_regiao: endereco?.getRegiao?.() || null,
      };

      const { data, error } = await supabase
        .from("instrutores")
        .update(dados)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error("Erro ao atualizar instrutor:", error);
      throw error;
    }
  }

  excluir(id) {
    return this.excluirAsync(id);
  }

  async excluirAsync(id) {
    try {
      const { error } = await supabase.from("instrutores").delete().eq("id", id);

      if (error) throw error;

      return true;
    } catch (error) {
      console.error("Erro ao excluir instrutor:", error);
      throw error;
    }
  }
}
