import { redirect } from "next/navigation";
import { auth } from "../../../auth";

export default async function NoAuthLayout({ children }) {//Olhar o que está acontecendo aqui

    const session = await auth()

    if (session) {
        redirect("/inicio")
    }

    return <>{children}</>
}