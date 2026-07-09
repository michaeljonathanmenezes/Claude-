import { Role, AffiliateStatus } from "@/lib/constants";
import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface User {
    id: string;
    role: Role;
    affiliateStatus: AffiliateStatus | null;
  }

  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      role: Role;
      affiliateStatus: AffiliateStatus | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: Role;
    affiliateStatus: AffiliateStatus | null;
  }
}
