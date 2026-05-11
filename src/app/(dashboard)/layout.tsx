import { AppSidebar } from "@/app/(dashboard)/_components/app-siebar";
import BreadCrumb from "@/features/diploma/components/breadcrumb";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/shared/components/ui/sidebar";

export default function DashboardLayout({children}:{children:React.ReactNode}){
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
                        {children}
                        </div>
                    </main>
                </SidebarInset>
            </SidebarProvider>

    )
}