import Link from "next/link";

export default function PaginaComLayout() {

  return (
    <div className="flex flex-col justifiy-center items-center h-screen text-2xl">
    <h1>Conteúdo da Página Raiz</h1>
     <Link href="/layout/filha">Ir para a Página Filha</Link>
    </div>
  )
}