import Link from "next/link";

export default function PaginaComLayout() {

  return (
    <div className="flex flex-col justify-center items-center text-2xl gap-5">
    <h1>Conteúdo da Página Raiz</h1>
     <Link href="/layout/filha" className="botao">Ir para a Página Filha</Link>
    </div>
  )
}