import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { reviewSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Não autorizado" }, { status: 403 });
  }

  const body = await request.json();
  const parsed = reviewSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos" },
      { status: 400 }
    );
  }

  const { affiliateId, action, rejectionReason } = parsed.data;

  const profile = await prisma.affiliateProfile.update({
    where: { id: affiliateId },
    data: {
      status: action === "APPROVE" ? "APPROVED" : "REJECTED",
      rejectionReason: action === "REJECT" ? rejectionReason || "Não especificado" : null,
      reviewedAt: new Date(),
      reviewedBy: session.user.id,
    },
  });

  return NextResponse.json({ id: profile.id, status: profile.status });
}
