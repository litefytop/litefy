export type NormalizeNumberOptions = {
  positiveInteger: boolean;
  min: number;
  max: number;
};

export function normalizeNumberValue(
  raw: string,
  { positiveInteger, min, max }: NormalizeNumberOptions,
): string {
  const trimmed = raw.trim();
  if (trimmed === "") return "";
  let num = parseFloat(trimmed);
  if (Number.isNaN(num)) return "";
  if (positiveInteger) {
    num = Math.floor(num);
    if (num < 0) num = 0;
  }
  if (num < min) num = min;
  if (num > max) num = max;
  return String(num);
}

export function groupThousands(numStr: string): string {
  if (numStr === "" || !/^-?\d+(\.\d*)?$/u.test(numStr)) return numStr;
  const negative = numStr.startsWith("-");
  const body = negative ? numStr.slice(1) : numStr;
  const [intPart, decPart] = body.split(".");
  const grouped = intPart.replaceAll(/\B(?=(\d{3})+(?!\d))/gu, ",");
  return `${negative ? "-" : ""}${grouped}${decPart !== undefined ? `.${decPart}` : ""}`;
}
