import { AppSidebar } from "@/app/(dashboard)/_components/app-siebar";
import BreadCrumb from "@/features/diploma/components/breadcrumb";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/shared/components/ui/sidebar";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";
import { redirect } from "next/navigation";
type Props = {
  user: React.ReactNode;
  admin: React.ReactNode;
  children: React.ReactNode;
};
export default async function DashboardLayout({user,admin,children }:Props){
    const session = await getServerSession(authOptions);
    if (!session) {
        redirect("/login");
    }
    const role = session.user.role;
    const isAdmin = role === "ADMIN" ;
    const isUser = role === "USER";
    if (!isAdmin && !isUser) {
       redirect("/login");
    }
    return(
        
            <SidebarProvider className="flex">
                {/* sidebar */}
                <AppSidebar  />
                {/* content */}
                <SidebarInset>
                    <main className="flex flex-col  bg-gray-50 min-h-screen">
                        {/* <SidebarTrigger className="bg-red-500"/> */}
                        {/* Header */}
                        <BreadCrumb/>
                        {/* content */}
                        <div className=" p-6 pb-5.5 grow bg-gray-50">
                          {isAdmin?admin: user}           
                        </div>
                    </main>
                </SidebarInset>
            </SidebarProvider>

    )
}