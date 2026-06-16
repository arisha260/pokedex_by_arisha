import { SendMailForm } from "./components/send-mail/form";



export function SendMail () {

    return (
        <section className="w-full h-full py-50">
            <div className="w-full max-w-175 m-auto flex flex-col gap-7.5 items-center justify-center">

                <div className="text-32">If you have some offers, write to us.</div>

                {/* form */}
                <SendMailForm />

            </div>
        </section>
    )
}