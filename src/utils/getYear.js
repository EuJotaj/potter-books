// A API retorna releaseDate no formato "Jun 26, 1997".
// Extrair os 4 dígitos do ano é mais seguro do que depender de new Date().
export function getYear(releaseDate) {
  const match = String(releaseDate ?? '').match(/\d{4}/)
  return match ? match[0] : 'Ano desconhecido'
}
