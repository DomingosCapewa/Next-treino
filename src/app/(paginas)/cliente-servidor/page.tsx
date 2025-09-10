import Cliente from "@/app/components/cliente-servidor/Cliente";
import Servidor from "@/app/components/cliente-servidor/servidor";

export default function PaginaClienteServidor() {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1>Componente Cliente</h1> {/* renderizado no cliente, usa os recursos do browser, por isso, é interativo(dinâmico) */}
        <Cliente />
      </div>
      <div>
        <h1>Componente Servidor</h1> {/* renderizado no servidor, não tem acesso aos recursos do browser, por isso, não é interativo(dinâmico) */}
        <Servidor />
      </div>
    </div>
  )
}