import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { firebaseConfigurado } from '../services/firebase';

import {
  adicionarTarefaFirestore,
  atualizarStatusTarefaFirestore,
  excluirTarefaFirestore,
  listarTarefasFirestore,
} from '../services/tarefaService';

import { NovaTarefa, Tarefa } from '../types/tarefa';

import { useAuth } from './AuthContext';

type TarefaContextData = {
  tarefas: Tarefa[];
  carregando: boolean;
  usandoFirebase: boolean;
  adicionarTarefa: (tarefa: NovaTarefa) => Promise<void>;
  excluirTarefa: (id: string) => Promise<void>;
  alternarStatusTarefa: (id: string) => Promise<void>;
  recarregarTarefas: () => Promise<void>;
};

const TarefaContext = createContext({} as TarefaContextData);

export function TarefaProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { usuario } = useAuth();

  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [carregando, setCarregando] = useState(false);

  const usandoFirebase = firebaseConfigurado;

  async function recarregarTarefas() {
    if (!usuario) {
      setTarefas([]);
      return;
    }

    setCarregando(true);

    try {
      if (usandoFirebase) {
        const tarefasBanco = await listarTarefasFirestore(
          usuario.email
        );

        setTarefas(tarefasBanco);
        return;
      }

      setTarefas([]);
    } catch (error) {
      console.log('Erro ao carregar tarefas:', error);
      setTarefas([]);
    } finally {
      setCarregando(false);
    }
  }

  async function adicionarTarefa(novaTarefa: NovaTarefa) {
    if (!usuario) return;

    const tarefaLocal: Tarefa = {
      id: `local-${Date.now()}`,
      ...novaTarefa,
      concluida: false,
      criadoEm: Date.now(),
    };

    setTarefas((tarefasAtuais) => [
      tarefaLocal,
      ...tarefasAtuais,
    ]);

    if (!usandoFirebase) return;

    try {
      const tarefaBanco = await adicionarTarefaFirestore(
        usuario.email,
        novaTarefa
      );

      setTarefas((tarefasAtuais) =>
        tarefasAtuais.map((tarefa) =>
          tarefa.id === tarefaLocal.id
            ? tarefaBanco
            : tarefa
        )
      );
    } catch (error) {
      console.log(
        'Erro ao salvar tarefa no Firestore:',
        error
      );
    }
  }

  async function excluirTarefa(id: string) {
    if (!usuario) return;

    setTarefas((tarefasAtuais) =>
      tarefasAtuais.filter(
        (tarefa) => tarefa.id !== id
      )
    );

    if (!usandoFirebase || id.startsWith('local-')) {
      return;
    }

    try {
      await excluirTarefaFirestore(usuario.email, id);
    } catch (error) {
      console.log(
        'Erro ao excluir tarefa no Firestore:',
        error
      );
    }
  }

  async function alternarStatusTarefa(id: string) {
    if (!usuario) return;

    const tarefa = tarefas.find(
      (item) => item.id === id
    );

    if (!tarefa) return;

    const novoStatus = !tarefa.concluida;

    setTarefas((tarefasAtuais) =>
      tarefasAtuais.map((item) =>
        item.id === id
          ? {
              ...item,
              concluida: novoStatus,
            }
          : item
      )
    );

    if (!usandoFirebase || id.startsWith('local-')) {
      return;
    }

    try {
      await atualizarStatusTarefaFirestore(
        usuario.email,
        id,
        novoStatus
      );
    } catch (error) {
      console.log(
        'Erro ao atualizar status no Firestore:',
        error
      );
    }
  }

  useEffect(() => {
    recarregarTarefas();
  }, [usuario?.email]);

  return (
    <TarefaContext.Provider
      value={{
        tarefas,
        carregando,
        usandoFirebase,
        adicionarTarefa,
        excluirTarefa,
        alternarStatusTarefa,
        recarregarTarefas,
      }}
    >
      {children}
    </TarefaContext.Provider>
  );
}

export function useTarefas() {
  return useContext(TarefaContext);
}