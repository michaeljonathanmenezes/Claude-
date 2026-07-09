import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col items-center justify-center gap-6 px-6">
      <h1 className="text-2xl font-bold">Entrar</h1>
      <LoginForm />
    </main>
  );
}
