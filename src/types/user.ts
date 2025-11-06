export interface UserRequest {
  username: string;
  age: number;
  hobbies: string[];
}

export interface User extends UserRequest {
  id: string;
}
