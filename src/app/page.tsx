import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-8 px-6 text-center">
      <div>
        <h1 className="bg-gradient-to-r from-tiktok-pink to-tiktok-cyan bg-clip-text text-4xl font-bold text-transparent">
          Programa de Afiliados TikTok
        </h1>
        <p className="mt-4 text-neutral-500 dark:text-neutral-400">
          Cadastre-se como afiliado, acompanhe o status da sua aprovação e comece
          a divulgar seus links exclusivos.
        </p>
      </div>
      <div className="flex gap-4">
        <Link
          href="/cadastro"
          className="rounded-full bg-tiktok-pink px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Quero ser afiliado
        </Link>
        <Link
          href="/login"
          className="rounded-full border border-neutral-300 px-6 py-3 font-semibold transition hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
        >
          Já sou afiliado
        </Link>
      </div>
    </main>
  );
}
