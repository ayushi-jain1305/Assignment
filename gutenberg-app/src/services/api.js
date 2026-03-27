// Using native fetch instead of axios

const BASE_URL = "https://gutendex.com/books";

export const fetchBooks = async (params) => {
  const query = new URLSearchParams(params).toString();

  const res = await fetch(`${BASE_URL}?${query}`);

  if (!res.ok) throw new Error("API error");

  return res.json();
};

export const fetchByUrl = async (url) => {
  const res = await fetch(url);

  if (!res.ok) throw new Error("API error");

  return res.json();
};