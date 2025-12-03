import Pessoa from "./Pessoa.js";

export default class PF extends Pessoa {
  #cpf;
  #dataNascimento;

  setCPF(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    }
    return false;
  }

  getCPF() {
    return this.#cpf;
  }

  setDataNascimento(dataNascimento) {
    if (dataNascimento) {
      this.#dataNascimento = dataNascimento;
      return true;
    }
    return false;
  }

  getDataNascimento() {
    return this.#dataNascimento;
  }
}