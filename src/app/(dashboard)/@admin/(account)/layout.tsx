import ProfileLayout from "@/shared/components/custom-ui/account-layout";


export default function AdminAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ProfileLayout>{children}</ProfileLayout>;
}