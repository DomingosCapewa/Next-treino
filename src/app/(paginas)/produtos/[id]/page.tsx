import ProdutoDetalhes from "@/app/components/produto/ProdutoDetalhes";
import { obterProdutoPorId } from "@/data/service/obterProdutoPorId";
import Link from "next/link";

export default async function PaginaProduto(props: any) {
  const produto = await obterProdutoPorId(+props.params.id);

  if (!produto) {
    return <div>Produto não encontrado!</div>
  }
  return (
    <div className="flex flex-col gap-5">
      <ProdutoDetalhes produto={produto} />
      <Link href="/produtos" className="self-center text-blue-500 hover:underline">Voltar para a lista de produtos</Link>
    </div>
  )
}

