'use server'

import produtos from "../constants/produtos"
import { Esperar } from "./utils"


export async function obterProdutoPorId(id: number) {
  await Esperar(3000)
  const produto = produtos.find((produto) => produto.id === id)
  return produto
}