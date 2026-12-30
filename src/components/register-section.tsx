import { Section } from "@/components/section";
import { RegisterForm } from "@/components/register-form";
import { bookLabel, datesConfirmed, formConnected } from "@/content/site";

export function RegisterSection() {
  return (
    <Section id="register" dark labelledBy="register-title" className="grain">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="register-title" className="text-h2">{bookLabel}</h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted-foreground">
            {formConnected
              ? datesConfirmed
                ? "Leave your details and I'll email you to confirm. "
                : "Leave your details and I'll email you when the first classes are locked in. "
              : "Day, time and venue are being locked in now. "}
            Your first class is free.
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7"><RegisterForm /></div>
      </div>
    </Section>
  );
}
