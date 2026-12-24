// Ported from Delox: app/Services/FractionalIndexingService.php.
// Keys are printable ASCII strings that sort by byte order.
const FIRST_CODE = '!'.charCodeAt(0)
const LAST_CODE = '~'.charCodeAt(0)

/** Returns a key that sorts after `previous` and before `next`; null means there is no neighbour. */
export function generateKeyBetween(previous: string | null, next: string | null): string {
  if (previous === null && next === null) return 'a0'
  if (previous === null) return keyBefore(next as string)

  if (next === null) {
    const lastCode = previous.charCodeAt(previous.length - 1)
    return lastCode < LAST_CODE
      ? previous.slice(0, -1) + String.fromCharCode(lastCode + 1)
      : `${previous}V`
  }

  if (previous >= next) throw new Error('The previous key must sort before the next key.')

  let common = 0
  while (common < previous.length && common < next.length && previous[common] === next[common]) common += 1
  if (common === previous.length) return previous + keyBefore(next.slice(common))

  const previousCode = previous.charCodeAt(common)
  const nextCode = next.charCodeAt(common)
  return nextCode - previousCode > 1
    ? previous.slice(0, common) + String.fromCharCode(Math.floor((previousCode + nextCode) / 2))
    : `${previous}V`
}

function keyBefore(next: string): string {
  const firstCode = next.charCodeAt(0)
  if (firstCode > FIRST_CODE + 1) return String.fromCharCode(Math.floor((firstCode + FIRST_CODE) / 2))
  if (firstCode === FIRST_CODE + 1) return '!V'
  if (next.length <= 1) throw new Error('There is no key between the supplied bounds.')
  return `!${keyBefore(next.slice(1))}`
}
