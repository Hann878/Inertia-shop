export const formatThousand = (value) => {
  return new Intl.NumberFormat("id-ID").format(value);
};

export const withCurrency = (value) => {
  return `Rp ${value}`;
};

export const parseUnixToDate = (unix) => {
  const date = new Date(unix * 1000);

  const month = date.getMonth() + 1;

  return `${date.getFullYear()}-${
    month >= 10 ? month : `0${month}`
  }-${date.getDate()}`;
};
