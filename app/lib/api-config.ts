import axios from "axios";

export const RENTAL_API_URL = "https://car-rental-api.goit.study";

export const api = axios.create({
  baseURL: RENTAL_API_URL,
});
