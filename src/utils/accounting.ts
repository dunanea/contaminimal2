/**
 * Rounds a number to exactly 2 decimal places to avoid floating point issues.
 */
export const roundTo2 = (num: number): number => {
  return Math.round((num + Number.EPSILON) * 100) / 100;
};

/**
 * Normalizes an accounting numeric string input to a valid JavaScript number.
 */
export const parseAccountingNumber = (input: string | number): number => {
  if (typeof input === 'number') return roundTo2(input);
  if (!input) return 0;

  // 1. Remove currency symbols and non-numeric characters except , . -
  let clean = input.toString().replace(/[^\d,.-]/g, '').trim();

  // 2. Handle comma as decimal separator. 
  const lastComma = clean.lastIndexOf(',');
  const lastDot = clean.lastIndexOf('.');

  if (lastComma > lastDot) {
    clean = clean.replace(/\./g, '').replace(',', '.');
  } else if (lastDot > lastComma) {
    clean = clean.replace(/,/g, '');
  } else if (lastComma !== -1) {
    clean = clean.replace(',', '.');
  }

  const result = parseFloat(clean);
  return isNaN(result) ? 0 : roundTo2(result);
};

/**
 * Validates the fundamental accounting equation ignoring case, spaces and accents.
 * Accepts variations like A=P+PN, Activo = Pasivo + Patrimonio Neto, etc.
 */
export const validateAccountingEquation = (input: string): boolean => {
  if (!input) return false;

  const normalize = (str: string) => {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Remove accents
      .replace(/\s+/g, "") // Remove spaces
      .replace(/patrimonioneto/g, "pn")
      .replace(/patrimonio/g, "pn")
      .replace(/neto/g, "pn")
      .replace(/activo/g, "a")
      .replace(/pasivo/g, "p");
  };

  const normalized = normalize(input);
  
  const validEquations = [
    "a=p+pn",
    "a=pn+p",
    "pn=a-p",
    "p=a-pn"
  ];

  return validEquations.includes(normalized);
};

/**
 * Formats a number for accounting display
 */
export const formatAccountingNumber = (num: number): string => {
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};
