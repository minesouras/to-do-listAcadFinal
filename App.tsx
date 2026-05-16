import AppNavegacao from './src/navegacao/AppNavegacao';
import { AuthProvider } from './src/context/AuthContext';
import { TarefaProvider } from './src/context/TarefaContext';

export default function App() {
  return (
    <AuthProvider>
      <TarefaProvider>
        <AppNavegacao />
      </TarefaProvider>
    </AuthProvider>
  );
}
