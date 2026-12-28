import { Button } from "@/app/components/ui/button";
import Link from "next/link"

export default function Register() {
    return (
        <form className="bg-[#0B1120] min-h-screen flex justify-center items-center animate-fade-up">
            <div className="flex w-full max-w-md bg-[#111C2E] border border-[#24344B] rounded-xl p-6 flex-col">
                <div className="pb-5">
                    <h1 className="flex justify-center text-slate-100 text-2xl">Create account</h1>

                    <p className="flex justify-center text-slate-500">Start building your productivity workspace</p>
                </div>

                <div className="flex flex-col gap-3">
                    <input
                    type="text"
                    placeholder="Username"
                    className="w-full bg-[#0B1120] border border-[#24344B] rounded-lg p-2 text-slate-100"/>

                    <input
                    type="email"
                    placeholder="Email"
                    className="w-full bg-[#0B1120] border border-[#24344B] rounded-lg p-2 text-slate-100"/>

                    <input
                    type="password"
                    placeholder="Password"
                    className="w-full bg-[#0B1120] border border-[#24344B] rounded-lg p-2 text-slate-100"/>

                    <Button className="flex w-4/6 self-center bg-blue-600 hover:bg-blue-700 text-white border-0">
                        Create account
                    </Button>

                    <div className="flex flex-row items-center gap-1 mt-2">
                        <p className="text-center text-sm text-slate-400">Already have an account?</p>
                        <Link href="/login" className="text-blue-500 hover:text-blue-400 text-sm">Log in</Link>
                    </div>
                </div>
            </div>
        </form>
    )
}