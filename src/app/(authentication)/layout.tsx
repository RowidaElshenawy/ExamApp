import Learning from "../../features/auth/components/learning"

export default function AuthenticationLayout({children}:{children:React.ReactNode}){
    return(
        <main className="min-h-screen flex flex-col lg:flex-row ">
                {/* side section */}
                <Learning/>
                {/* Routes */}
                <section className="py-10  flex  justify-center items-center lg:basis-1/2">
                    {children}
                </section>
        </main>
    )
}