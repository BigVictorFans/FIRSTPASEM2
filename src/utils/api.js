import axios from "axios";

const API_URL = "http://localhost:5123/";

//fetching data
export async function fetchCourses(category, difficulty, price) {
  const response = await axios.get(
    API_URL +
      "courses?" +
      (category === "All Categories" ? "" : "category=" + category)
      +
      (difficulty === "All Difficulties" ? "" : "&difficulty=" + difficulty)
      +
      (price === "All Prices" ? "" : "&price=" + price)
  );
  // http://localhost:5123/products?page=1&category=Consoles
  return response.data;
}

export const fetchCategories = async () => {
  const response = await axios.get(API_URL + "categories");
  return response.data;
};

export const fetchDifficulties = async () => {
  const response = await axios.get(API_URL + "difficulties");
  return response.data;
};

export const fetchPrices = async () => {
  const response = await axios.get(API_URL + "prices");
  return response.data;
};
//fetching data end

/*
  INSTRUCTIONS:
  - create a constant API_URL that contains the base URL for the API
  - create a function fetchCourses that fetches the courses from the API
  - create a function fetchCategories that fetches the categories from the API
  - create a function fetchDifficulties that fetches the difficulties from the API
  - create a function fetchPrices that fetches the prices from the API
*/