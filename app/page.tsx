import { redirect } from "next/navigation";

export default async function RootPage() {
  redirect(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/ro/`);
}
