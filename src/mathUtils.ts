// Math utilities - no rules to violate, just normal code

export function add(a: number, b: number): number {
  return a + b
}

export function multiply(a: number, b: number): number {
  return a * b
}

export function divide(a: number, b: number): number | null {
  if (b === 0) return null
  return a / b
}

export function average(numbers: number[]): number {
  if (numbers.length === 0) return 0
  const sum = numbers.reduce((acc, n) => acc + n, 0)
  return sum / numbers.length
}
