/*
  # Corrigir Políticas RLS para Acesso Público
  
  1. Mudanças
    - Remove políticas que exigem autenticação
    - Cria novas políticas que permitem acesso público (anônimo) para todas operações
    - Mantém RLS habilitado mas com políticas permissivas
  
  2. Segurança
    - RLS permanece habilitado em ambas tabelas
    - Políticas permitem acesso público para SELECT, INSERT, UPDATE e DELETE
    - Adequado para aplicação sem sistema de autenticação
*/

-- Remover políticas antigas da tabela instrutores
DROP POLICY IF EXISTS "Permitir leitura pública de instrutores" ON instrutores;
DROP POLICY IF EXISTS "Permitir inserção de instrutores autenticados" ON instrutores;
DROP POLICY IF EXISTS "Permitir atualização de instrutores autenticados" ON instrutores;
DROP POLICY IF EXISTS "Permitir exclusão de instrutores autenticados" ON instrutores;

-- Criar novas políticas para acesso público na tabela instrutores
CREATE POLICY "Permitir leitura pública de instrutores"
  ON instrutores
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Permitir inserção pública de instrutores"
  ON instrutores
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Permitir atualização pública de instrutores"
  ON instrutores
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Permitir exclusão pública de instrutores"
  ON instrutores
  FOR DELETE
  TO public
  USING (true);

-- Remover políticas antigas da tabela cursos
DROP POLICY IF EXISTS "Permitir leitura pública de cursos" ON cursos;
DROP POLICY IF EXISTS "Permitir inserção de cursos autenticados" ON cursos;
DROP POLICY IF EXISTS "Permitir atualização de cursos autenticados" ON cursos;
DROP POLICY IF EXISTS "Permitir exclusão de cursos autenticados" ON cursos;

-- Criar novas políticas para acesso público na tabela cursos
CREATE POLICY "Permitir leitura pública de cursos"
  ON cursos
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Permitir inserção pública de cursos"
  ON cursos
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Permitir atualização pública de cursos"
  ON cursos
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Permitir exclusão pública de cursos"
  ON cursos
  FOR DELETE
  TO public
  USING (true);
