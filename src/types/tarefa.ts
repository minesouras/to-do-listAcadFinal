import { CategoriaTreino } from '../constants/categorias';

export type Tarefa = {
  id: string;
  titulo: string;
  descricao: string;
  categoria: CategoriaTreino;
  concluida: boolean;
  criadoEm: number;
};

export type NovaTarefa = Pick<Tarefa, 'titulo' | 'descricao' | 'categoria'>;
