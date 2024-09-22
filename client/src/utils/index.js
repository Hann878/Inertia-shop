export const formatThousand = (value) => {
  return new Intl.NumberFormat("id-ID").format(value);
};

export const withCurrency = (value) => {
  return `Rp ${value}`;
};
