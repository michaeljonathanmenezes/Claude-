import RegisterForm from "@/components/RegisterForm";

export default function CadastroPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-6 px-6 py-12">
      <h1 className="text-2xl font-bold">Cadastro de afiliado</h1>
      <p className="text-center text-sm text-neutral-500 dark:text-neutral-400">
        Preencha seus dados. Nossa equipe vai analisar seu perfil e você será
        notificado assim que houver uma resposta.
      </p>
      <RegisterForm />
    </main>
  );
}
