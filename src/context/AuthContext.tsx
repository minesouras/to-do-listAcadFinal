import React, { createContext, useContext, useState } from 'react';
import { UsuarioTemporario } from '../types/usuario';

type AuthContextData = {
  usuario: UsuarioTemporario | null;
  login: (email: string, senha: string) => boolean;
  criarConta: (email: string, senha: string) => boolean;
  entrarSemConta: () => void;
  sair: () => void;
};

const AuthContext = createContext({} as AuthContextData);

function emailValido(email: string) {
  return email.trim().includes('@');
}

function senhaValida(senha: string) {
  return senha.trim().length >= 3;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<UsuarioTemporario | null>(null);

  function entrar(email: string, senha: string) {
    if (!emailValido(email) || !senhaValida(senha)) return false;

    setUsuario({
      email: email.trim().toLowerCase(),
      criadoEm: new Date().toLocaleString('pt-BR'),
      semConta: false,
    });

    return true;
  }

  function login(email: string, senha: string) {
    return entrar(email, senha);
  }

  function criarConta(email: string, senha: string) {
    return entrar(email, senha);
  }

  function entrarSemConta() {
    setUsuario({
      email: 'Visitante',
      criadoEm: new Date().toLocaleString('pt-BR'),
      semConta: true,
    });
  }

  function sair() {
    setUsuario(null);
  }

  return (
    <AuthContext.Provider
      value={{ usuario, login, criarConta, entrarSemConta, sair }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
