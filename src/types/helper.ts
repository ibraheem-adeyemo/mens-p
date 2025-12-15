export type ValueOf<T extends readonly { value: string }[]> =
  T[number]["value"];
