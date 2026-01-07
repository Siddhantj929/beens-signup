import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ImageUploader } from "./image-uploader";
import { TextInputWithCounter } from "./text-input-with-counter";
import { SelectableCardField } from "./selectable-card-field";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  useSendOTP,
  useVerifyOTP,
  useUpdateUser,
} from "@/queries/auth.mutations";
import { CircleX, Loader2 } from "lucide-react";

type Step = "DETAILS" | "OTP" | "SUBMITTING";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [step, setStep] = useState<Step>("DETAILS");
  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(30);
  const [error, setError] = useState<string | null>(null);

  // Refs for form inputs
  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const highlightRef = useRef<HTMLInputElement>(null);
  const genderRef = useRef<HTMLInputElement>(null);
  const imageUploaderRef = useRef<any>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const sendOTP = useSendOTP();
  const verifyOTP = useVerifyOTP();
  const updateUser = useUpdateUser();

  /* ───────────────── Resend Timer ───────────────── */
  useEffect(() => {
    if (step !== "OTP") return;
    setCooldown(30);
    const timer = setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [step]);

  /* ───────────────── Submit Details ───────────────── */
  const handleSendOTP = async () => {
    setError(null);
    setStep("SUBMITTING");

    const email = emailRef.current?.value;
    if (!email) return;

    try {
      const response = await sendOTP.mutateAsync(email);
      if (response.data?.existingUser != null) {
        navigate({ to: "/exists" });
        return;
      }
      setStep("OTP");
    } catch (err: any) {
      setError(err?.message || "An error occurred");
      setStep("DETAILS");
    }
  };

  /* ───────────────── Verify + Create ───────────────── */
  const handleCreateAccount = async () => {
    setError(null);
    setStep("SUBMITTING");

    const email = emailRef.current?.value;
    const fullName = fullNameRef.current?.value || "";
    const [firstName, ...lastNameParts] = fullName.trim().split(" ");
    const lastName = lastNameParts.join(" ");
    const highlight = highlightRef.current?.value;
    const gender = genderRef.current?.value;
    const images = imageUploaderRef.current?.getImages() || [];

    if (!email) return;

    try {
      const verifyRes = await verifyOTP.mutateAsync({
        email,
        otp,
      });

      const { accessToken } = verifyRes.data;

      const searchParams = new URLSearchParams(location.search);
      const utm_source = searchParams.get("utm_source");
      const utm_medium = searchParams.get("utm_medium");
      const utm_campaign = searchParams.get("utm_campaign");

      const updateData = {
        firstName,
        lastName,
        gender,
        highlight,
        images,
      };

      const response = await updateUser.mutateAsync({
        token: accessToken,
        data: updateData,
        ...(utm_source && { utm_source }),
        ...(utm_medium && { utm_medium }),
        ...(utm_campaign && { utm_campaign }),
      });

      if (response.success) {
        navigate({ to: "/success" });
      }
    } catch (err: any) {
      setError(err?.message || "An error occurred");
      setStep("OTP");
    }
  };

  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      onSubmit={(e) => {
        e.preventDefault();
        step === "DETAILS" ? handleSendOTP() : handleCreateAccount();
      }}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Fill in the form below to create your account
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="name">Full Name</FieldLabel>
          <Input
            ref={fullNameRef}
            id="name"
            type="text"
            placeholder="John Doe"
            required
            disabled={step !== "DETAILS"}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            ref={emailRef}
            id="email"
            type="email"
            placeholder="m@example.com"
            required
            disabled={step !== "DETAILS"}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="highlight">About Yourself</FieldLabel>
          <FieldDescription>
            You can share about your hobbies and interests!
          </FieldDescription>
          <TextInputWithCounter
            ref={highlightRef}
            id="highlight"
            type="text"
            placeholder="Singer and dancer"
            maxLength={20}
            disabled={step !== "DETAILS"}
            required
          />
        </Field>

        <Field>
          <FieldLabel>Gender</FieldLabel>
          <SelectableCardField
            ref={genderRef}
            name="gender"
            disabled={step !== "DETAILS"}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="name">Profile Images</FieldLabel>
          <FieldDescription>You can add upto 3 images</FieldDescription>
          <ImageUploader ref={imageUploaderRef} disabled={step !== "DETAILS"} />
        </Field>

        {step === "OTP" && (
          <>
            <FieldSeparator className="mt-1">
              Please enter the OTP
            </FieldSeparator>
            <Field>
              <FieldLabel
                htmlFor="name"
                className="justify-center text-muted-foreground gap-1"
              >
                Otp sent to
                <span className="font-medium text-foreground">
                  {emailRef.current?.value}
                </span>
              </FieldLabel>
              <InputOTP
                maxLength={4}
                pattern={REGEXP_ONLY_DIGITS}
                value={otp}
                onChange={setOtp}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                </InputOTPGroup>
              </InputOTP>
            </Field>
          </>
        )}

        <Field className="mt-0">
          {/* PRIMARY BUTTON */}
          <Button disabled={step === "SUBMITTING"}>
            {step === "DETAILS" && "Submit details"}
            {step === "OTP" && "Create account"}
            {step === "SUBMITTING" && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
          </Button>
        </Field>
      </FieldGroup>

      {/* SECONDARY ACTIONS */}
      {step === "OTP" && (
        <div className="flex -mt-3 gap-3 justify-center">
          <Button
            type="button"
            variant="ghost"
            disabled={cooldown > 0}
            onClick={async () => {
              setError(null);
              const email = emailRef.current?.value;
              if (email) {
                try {
                  await sendOTP.mutateAsync(email);
                } catch (err: any) {
                  setError(err?.message || "An error occurred");
                }
              }
            }}
          >
            Resend OTP {cooldown > 0 && `(${cooldown}s)`}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setStep("DETAILS")}
          >
            Edit details
          </Button>
        </div>
      )}

      {error && (
        <div className="flex justify-start items-start gap-2 px-3 py-2 rounded-md border-red-500 bg-red-50 text-red-700">
          <CircleX /> {error}
        </div>
      )}
    </form>
  );
}
