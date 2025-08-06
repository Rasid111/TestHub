import Question from "./question";
import Subject from "./subject";

export default interface Test {
  id: string,
  subject: Subject;
  date: Date;
  language: string;
  questions?: Question[];
}
