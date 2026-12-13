import { redirect } from "next/navigation";

// الصفحة الرئيسية بتحوّل على اللوجين (غيّرها لما تعمل الهوم)
export default function Home() {
  redirect("/login");
}
