import { zodResolver } from "@hookform/resolvers/zod";
import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useForm } from "react-hook-form";
import { formSchema } from "../../schemas/SendMail";
import type z from "zod";

type FormStateInput = z.input<typeof formSchema>
type FormStateOutput = z.output<typeof formSchema>

export function SendMailForm () {

    const { register, handleSubmit, formState, reset, } = useForm<FormStateInput, unknown, FormStateOutput>(
        { 
            delayError: 500, 
            resolver: zodResolver(formSchema)
        }
    );


    const { errors } = formState; 

    const onSubmit = async (data: FormStateOutput) => {
        try {
            const res = await fetch("http://localhost:3000/send-mail", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            console.log(result);

            reset();
        } catch (e) {
            console.log(e);
        }
    };

    return ( 
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full flex flex-col gap-2.5"
        >
            <SendMailInput
                placeholder="your name"
                {...register("name")}
            />

            {errors.name && (
                <span className="text-red-500 text-14">
                    {errors.name.message}
                </span>
            )}

            <SendMailInput
                type="email"
                placeholder="your email"
                {...register("email")}
            />

            {errors.email && (
                <span className="text-red-500 text-14">
                    {errors.email.message}
                </span>
            )}

            <SendMailTextarea
                placeholder="your message"
                rows={6}
                {...register("message")}
            />

            {errors.message && (
                <span className="text-red-500 text-14">
                    {errors.message.message}
                </span>
            )}

            <button
                type="submit"
                className="text-16 underline outline-0"
            >
                Send mail
            </button>
        </form>
    );
}

type InputProps = InputHTMLAttributes<HTMLInputElement>;

const SendMailInput = forwardRef<HTMLInputElement, InputProps>(
    (props, ref) => {
        return (
            <div className="w-full bg-[#E5E5E5] rounded-[10px] text-16">
                <input
                    ref={ref}
                    className="px-2.5 py-4.75 w-full h-full outline-0 bg-transparent"
                    {...props}
                />
            </div>
        );
    }
);

SendMailInput.displayName = "SendMailInput";

type TextareaProps =
    TextareaHTMLAttributes<HTMLTextAreaElement>;

const SendMailTextarea = forwardRef<
    HTMLTextAreaElement,
    TextareaProps
>((props, ref) => {
    return (
        <div className="w-full bg-[#E5E5E5] rounded-[10px] text-16">
            <textarea
                ref={ref}
                className="px-2.5 py-4.75 w-full outline-0 bg-transparent resize-none"
                {...props}
            />
        </div>
    );
});

SendMailTextarea.displayName = "SendMailTextarea";