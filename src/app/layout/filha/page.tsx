import Link from "next/link";

export default function PaginaFilhaComLayout() {
  return (
    <div>
      <h1>Conteúdo da Página Filha</h1>
      <div className="flex gap-5">
        <Link href="/layout">Voltar</Link>
        <Link href="/">Início</Link>
      </div>
    </div>
  )
}
