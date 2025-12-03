import PF from "./PF.js";

export default class Instrutor extends PF {
  #especialidade;

  setEspecialidade(especialidade) {
    if (especialidade) {
      this.#especialidade = especialidade;
      return true;
    }
    return false;
  }

  getEspecialidade() {
    return this.#especialidade;
  }
}
