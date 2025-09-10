async function Esperar(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export { Esperar }