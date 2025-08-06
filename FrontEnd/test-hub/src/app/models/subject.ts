import Test from "./test";

export default interface Subject {
  id: string;
  name: string;
  tests?: Test[];
}
