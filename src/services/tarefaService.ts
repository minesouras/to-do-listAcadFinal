import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';

import { db } from './firebase';
import { NovaTarefa, Tarefa } from '../types/tarefa';

function usuarioId(email: string) {
  return encodeURIComponent(email.trim().toLowerCase());
}

function tarefasRef(email: string) {
  if (!db) throw new Error('Firebase não configurado.');
  return collection(db, 'usuarios', usuarioId(email), 'tarefas');
}

function tarefaDoc(email: string, id: string) {
  if (!db) throw new Error('Firebase não configurado.');
  return doc(db, 'usuarios', usuarioId(email), 'tarefas', id);
}

export async function listarTarefasFirestore(email: string): Promise<Tarefa[]> {
  const snapshot = await getDocs(query(tarefasRef(email), orderBy('criadoEm', 'desc')));

  return snapshot.docs.map((documento) => ({
    id: documento.id,
    ...(documento.data() as Omit<Tarefa, 'id'>),
  }));
}

export async function adicionarTarefaFirestore(
  email: string,
  tarefa: NovaTarefa
): Promise<Tarefa> {
  const novaTarefa = {
    ...tarefa,
    concluida: false,
    criadoEm: Date.now(),
  };

  const ref = await addDoc(tarefasRef(email), novaTarefa);

  return {
    id: ref.id,
    ...novaTarefa,
  };
}

export async function excluirTarefaFirestore(email: string, id: string) {
  await deleteDoc(tarefaDoc(email, id));
}

export async function atualizarStatusTarefaFirestore(
  email: string,
  id: string,
  concluida: boolean
) {
  await updateDoc(tarefaDoc(email, id), { concluida });
}
