// Format angka ke gaya Indonesia (koma desimal), konsisten dengan tampilan yang sudah ada (mis. 0,50).
export const formatNumber = (n: number, digits = 4): string =>
  n.toFixed(digits).replace(".", ",");
