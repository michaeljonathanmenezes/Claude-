import Link from "next/link";

export default function CadastroSucessoPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold">Cadastro enviado!</h1>
      <p className="text-neutral-500 dark:text-neutral-400">
        Recebemos suas informações. Assim que seu cadastro for analisado, você
        poderá acompanhar o status fazendo login.
      </p>
      <Link href="/login" className="font-semibold text-tiktok-pink">
        Ir para o login
      </Link>
    </main>
  );
}
