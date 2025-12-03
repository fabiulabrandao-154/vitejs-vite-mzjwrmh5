/*
  # Sistema de Cadastro - Instrutores e Cursos

  ## Tabelas Criadas
  
  ### 1. instrutores
  Armazena informações dos instrutores da academia
  - `id` (uuid, primary key) - Identificador único
  - `nome` (text, obrigatório) - Nome completo do instrutor
  - `email` (text, único, obrigatório) - Email para contato
  - `cpf` (text, único, obrigatório) - CPF do instrutor
  - `especialidade` (text, obrigatório) - Área de especialização (Musculação, Natação, etc)
  - `telefone_ddd` (text) - DDD do telefone
  - `telefone_numero` (text) - Número do telefone
  - `endereco_cep` (text) - CEP do endereço
  - `endereco_logradouro` (text) - Rua, número e complemento
  - `endereco_bairro` (text) - Bairro
  - `endereco_cidade` (text) - Cidade
  - `endereco_uf` (text) - Estado (UF)
  - `endereco_regiao` (text) - Região do país
  - `created_at` (timestamptz) - Data de criação do registro
  - `updated_at` (timestamptz) - Data da última atualização

  ### 2. cursos
  Armazena informações dos cursos oferecidos
  - `id` (uuid, primary key) - Identificador único
  - `titulo` (text, obrigatório) - Título do curso
  - `descricao` (text) - Descrição detalhada do curso
  - `carga_horaria` (integer, obrigatório) - Carga horária em horas
  - `online` (boolean, default false) - Indica se o curso é online
  - `instrutor_id` (uuid, foreign key) - Referência ao instrutor responsável
  - `created_at` (timestamptz) - Data de criação do registro
  - `updated_at` (timestamptz) - Data da última atualização

  ## Segurança (RLS)
  
  ### Políticas de Acesso
  1. Todas as tabelas têm RLS habilitado
  2. Acesso público para leitura (SELECT) - permite visualização sem autenticação
  3. Operações de escrita (INSERT, UPDATE, DELETE) requerem autenticação
  
  ## Índices
  - Índice em `instrutores.especialidade` para filtros rápidos
  - Índice em `cursos.online` para filtrar cursos online
  - Índice em `cursos.instrutor_id` para buscas por instrutor
*/

-- Criar tabela de instrutores
CREATE TABLE IF NOT EXISTS instrutores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  email text UNIQUE NOT NULL,
  cpf text UNIQUE NOT NULL,
  especialidade text NOT NULL,
  telefone_ddd text,
  telefone_numero text,
  endereco_cep text,
  endereco_logradouro text,
  endereco_bairro text,
  endereco_cidade text,
  endereco_uf text,
  endereco_regiao text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Criar tabela de cursos
CREATE TABLE IF NOT EXISTS cursos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo text NOT NULL,
  descricao text,
  carga_horaria integer NOT NULL CHECK (carga_horaria > 0),
  online boolean DEFAULT false,
  instrutor_id uuid REFERENCES instrutores(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Criar índices para melhorar performance
CREATE INDEX IF NOT EXISTS idx_instrutores_especialidade ON instrutores(especialidade);
CREATE INDEX IF NOT EXISTS idx_cursos_online ON cursos(online);
CREATE INDEX IF NOT EXISTS idx_cursos_instrutor_id ON cursos(instrutor_id);

-- Habilitar RLS
ALTER TABLE instrutores ENABLE ROW LEVEL SECURITY;
ALTER TABLE cursos ENABLE ROW LEVEL SECURITY;

-- Políticas para instrutores
CREATE POLICY "Permitir leitura pública de instrutores"
  ON instrutores FOR SELECT
  USING (true);

CREATE POLICY "Permitir inserção de instrutores autenticados"
  ON instrutores FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Permitir atualização de instrutores autenticados"
  ON instrutores FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Permitir exclusão de instrutores autenticados"
  ON instrutores FOR DELETE
  TO authenticated
  USING (true);

-- Políticas para cursos
CREATE POLICY "Permitir leitura pública de cursos"
  ON cursos FOR SELECT
  USING (true);

CREATE POLICY "Permitir inserção de cursos autenticados"
  ON cursos FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Permitir atualização de cursos autenticados"
  ON cursos FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Permitir exclusão de cursos autenticados"
  ON cursos FOR DELETE
  TO authenticated
  USING (true);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para instrutores
DROP TRIGGER IF EXISTS update_instrutores_updated_at ON instrutores;
CREATE TRIGGER update_instrutores_updated_at
  BEFORE UPDATE ON instrutores
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger para cursos
DROP TRIGGER IF EXISTS update_cursos_updated_at ON cursos;
CREATE TRIGGER update_cursos_updated_at
  BEFORE UPDATE ON cursos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
