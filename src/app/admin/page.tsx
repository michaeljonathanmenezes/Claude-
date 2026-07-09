import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SignOutButton from "@/components/SignOutButton";
import AffiliateReviewActions from "@/components/AffiliateReviewActions";

const STATUS_LABEL: Record<string, string> = {
  PENDING: "Em análise",
  APPROVED: "Aprovado",
  REJECTED: "Rejeitado",
};

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/dashboard");

  const affiliates = await prisma.affiliateProfile.findMany({
    include: { user: true },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-6 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Painel de afiliados</h1>
        <SignOutButton />
      </div>

      <div className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-neutral-100 dark:bg-neutral-900">
            <tr>
              <th className="px-4 py-3">Nome</th>
              <th className="px-4 py-3">TikTok</th>
              <th className="px-4 py-3">Seguidores</th>
              <th className="px-4 py-3">Nicho</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {affiliates.map((affiliate) => (
              <tr key={affiliate.id} className="border-t border-neutral-200 dark:border-neutral-800">
                <td className="px-4 py-3">
                  <div className="font-medium">{affiliate.user.name}</div>
                  <div className="text-neutral-500 dark:text-neutral-400">{affiliate.user.email}</div>
                </td>
                <td className="px-4 py-3">{affiliate.tiktokHandle}</td>
                <td className="px-4 py-3">{affiliate.followersCount.toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3">{affiliate.niche}</td>
                <td className="px-4 py-3">{STATUS_LABEL[affiliate.status]}</td>
                <td className="px-4 py-3">
                  {affiliate.status === "PENDING" ? (
                    <AffiliateReviewActions affiliateId={affiliate.id} />
                  ) : (
                    <span className="text-neutral-400">—</span>
                  )}
                </td>
              </tr>
            ))}
            {affiliates.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-neutral-500">
                  Nenhum afiliado cadastrado ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
