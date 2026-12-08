export type Post = {
  id: number;
  title: string;
  body: string;
};

export function postNumber(id: number) {
  return String(id).padStart(2, "0");
}
