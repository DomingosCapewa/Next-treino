'use server'

import produtos from "../constants/produtos"
import { Esperar } from "./utils"


export async function obterProdutos() {
  await Esperar(3000)
  return produtos
}