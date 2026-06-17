import { requireUser } from "@/lib/session";
import { listBranches } from "@/lib/branches";
import { MixMobileLogo } from "@/components/MixMobileLogo";
import { BranchSwitcher } from "@/components/BranchSwitcher";
import { DashboardNav } from "@/components/DashboardNav";
import { LogoutButton } from "@/components/LogoutButton";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const branches = await listBranches(user);

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-60 flex-col border-r border-white/10 bg-black/30 p-4">
        <MixMobileLogo className="mb-6 h-10 w-auto" />

        {user.role === "OWNER" && (
          <BranchSwitcher branches={branches} className="mb-6" />
        )}

        <DashboardNav role={user.role} />

        <div className="mt-auto pt-4">
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}