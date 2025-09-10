import Link from "next/link";


export default function PaginaFilhaComLayout() {


  return (
    <div className="flex flex-col justify-center items-center text-2xl gap-5">
      <h1>Conteúdo da Página Filha</h1>
      <div className="flex gap-5">
        <Link href="/layout" className="botao">Voltar</Link>
        <Link href="/" className="botao">Início</Link>
      </div>
    </div>
  )
}
