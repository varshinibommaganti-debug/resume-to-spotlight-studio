import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

const empty = { name: "", email: "", message: "", trap: "" };

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [formError, setFormError] = useState<string | null>(null);
  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (res.ok) {
        toast.success("Message sent. Thank you!");
        setValues(empty);
      } else {
        toast.error("Your message could not be sent. Please try again.");
      }
    },
    onError: () => toast.error("Your message could not be sent. Please try again."),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setFormError(null);
    mutation.mutate({ data: parsed.data });
  };

  const set = (key: keyof typeof empty) => (value: string) =>
    setValues((v) => ({ ...v, [key]: value }));

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            autoComplete="name"
            maxLength={100}
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={255}
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
        />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          data-testid="contact-trap"
          tabIndex={-1}
          autoComplete="off"
          value={values.trap}
          onChange={(e) => set("trap")(e.target.value)}
        />
      </div>
      {formError ? (
        <p role="alert" className="text-sm text-destructive">
          {formError}
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={mutation.isPending} className="w-full sm:w-auto">
        <Send className="size-4" />
        {mutation.isPending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
