import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SignOutButton from "@/components/SignOutButton";

const STATUS_LABEL: Record<string, string> = {
  PENDING: "Em análise",
  APPROVED: "Aprovado",
  REJECTED: "Rejeitado",
};

const STATUS_COLOR: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  APPROVED: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  REJECTED: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/login");
  if (session.user.role === "ADMIN") redirect("/admin");

  const profile = await prisma.affiliateProfile.findUnique({
    where: { userId: session.user.id },
  });

  if (!profile) redirect("/login");

  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col gap-6 px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Olá, {session.user.name}</h1>
        <SignOutButton />
      </div>

      <div className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800">
        <span
          className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${STATUS_COLOR[profile.status]}`}
        >
          {STATUS_LABEL[profile.status]}
        </span>

        {profile.status === "PENDING" && (
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Seu cadastro está sendo analisado pela nossa equipe. Assim que for
            aprovado ou rejeitado, esta página será atualizada.
          </p>
        )}

        {profile.status === "APPROVED" && (
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Parabéns! Seu cadastro foi aprovado. Em breve novidades sobre
            links e materiais de divulgação chegarão por aqui.
          </p>
        )}

        {profile.status === "REJECTED" && (
          <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
            Seu cadastro não foi aprovado desta vez.
            {profile.rejectionReason && (
              <>
                {" "}
                Motivo: <span className="font-medium">{profile.rejectionReason}</span>
              </>
            )}
          </p>
        )}

        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-neutral-500 dark:text-neutral-400">TikTok</dt>
            <dd className="font-medium">{profile.tiktokHandle}</dd>
          </div>
          <div>
            <dt className="text-neutral-500 dark:text-neutral-400">Seguidores</dt>
            <dd className="font-medium">{profile.followersCount.toLocaleString("pt-BR")}</dd>
          </div>
          <div>
            <dt className="text-neutral-500 dark:text-neutral-400">Nicho</dt>
            <dd className="font-medium">{profile.niche}</dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
