import type { NewUser, User } from "../types/user.model";
import axios from "axios";

const API_URL = "http://localhost:3000/users";

export const userKeys = {
  all: ["users"] as const,
};

export async function addUser(newUser: NewUser): Promise<User> {
  const res = await axios.post<User>(API_URL, newUser);
  return res.data;
}

export async function loginUser(
  username: string,
  password: string
): Promise<User[]> {
  const res = await axios.get<User[]>(
    `${API_URL}?username=${username}&password=${password}`
  );
  return res.data;
}
