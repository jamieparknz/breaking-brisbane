"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { site, groups, datesConfirmed, facebookUrl, formConnected } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your first name"),
  email: z.string().trim().email("Enter an email address like name@example.com"),
  group: z.string().min(1, "Choose a group"),
  experience: z.string().min(1, "Choose an experience level"),
  message: z.string().max(800, "Keep it under 800 characters").optional(),
  consent: z.boolean().refine((v) => v, "Tick this box so we can contact you"),
  _gotcha: z.string().optional(), // hidden field: people never see it, spam bots fill it in and Formspree drops them
});
type Values = z.infer<typeof schema>;

export function RegisterForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", group: "", experience: "", message: "", consent: false, _gotcha: "" },
  });

  async function onSubmit(values: Values) {
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, _subject: `${site.brand}: new sign up, ${values.group}` }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  // No destination yet: offer a way that works instead of a form that can't send.
  if (!formConnected) {
    return (
      <div className="border-l-4 border-signal py-2 pl-6">
        <p className="text-lg leading-relaxed">
          Message us on Facebook with your first name and the group you&apos;re interested in, and {site.instructor} will reply with the first dates.
        </p>
        {facebookUrl && (
          <Button asChild variant="tape" size="lg" className="mt-6 h-13 w-full sm:w-auto sm:px-8">
            <a href={facebookUrl}>Message us on Facebook</a>
          </Button>
        )}
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-l-4 border-signal pl-6 py-2">
        <p className="text-h2">You&apos;re on the list</p>
        <p className="mt-3 text-muted-foreground">{datesConfirmed ? `${site.instructor} will email you to confirm your class.` : `${site.instructor} will email you when times and the venue are confirmed.`}</p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="grid gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel>First name</FormLabel>
              <FormControl><Input autoComplete="given-name" className="h-11" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="email" render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl><Input type="email" autoComplete="email" className="h-11" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="group" render={({ field }) => (
            <FormItem>
              <FormLabel>Group</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl><SelectTrigger className="h-11 w-full data-[size=default]:h-11"><SelectValue placeholder="Choose a group" /></SelectTrigger></FormControl>
                <SelectContent>
                  {groups.map((g) => <SelectItem key={g.id} value={g.name}>{g.name}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="experience" render={({ field }) => (
            <FormItem>
              <FormLabel>Experience</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl><SelectTrigger className="h-11 w-full data-[size=default]:h-11"><SelectValue placeholder="Choose a level" /></SelectTrigger></FormControl>
                <SelectContent>
                  <SelectItem value="New to breaking">New to breaking</SelectItem>
                  <SelectItem value="Some experience">Some experience</SelectItem>
                  <SelectItem value="Been breaking a while">Been breaking a while</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
        </div>
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem>
            <FormLabel>Any questions? <span className="font-normal text-muted-foreground">(optional)</span></FormLabel>
            <FormControl><Textarea rows={4} {...field} /></FormControl>
            <FormDescription>Please leave out health details and children&apos;s surnames. {site.instructor} will ask about injuries in person.</FormDescription>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="consent" render={({ field }) => (
          <FormItem className="flex flex-row items-start gap-3">
            <FormControl><Checkbox checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} className="mt-0.5 size-5" /></FormControl>
            <div className="grid gap-1">
              <FormLabel className="font-normal leading-snug">I&apos;m the parent or guardian, or 18 or older, and happy to be contacted about classes.</FormLabel>
              <FormMessage />
            </div>
          </FormItem>
        )} />
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...form.register("_gotcha")} />
        {status === "error" && (
          <p role="alert" className="border-l-4 border-destructive p-4 text-sm text-destructive">
            That didn&apos;t send. Check your connection and try again
            {facebookUrl && <>, or <a href={facebookUrl} className="underline underline-offset-4">message us on Facebook</a></>}.
          </p>
        )}
        <Button type="submit" variant="tape" size="lg" disabled={form.formState.isSubmitting} className="h-13 w-full sm:w-auto sm:justify-self-start sm:px-8">
          {form.formState.isSubmitting && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {datesConfirmed ? "Book my free class" : "Send me the dates"}
        </Button>
        <p className="text-xs text-muted-foreground">Your details go to {site.instructor} through Formspree, a form service that also stores a copy. They are only used to contact you about classes.</p>
      </form>
    </Form>
  );
}
