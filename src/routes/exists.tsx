import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/exists")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2">
          <a
            href="https://beens.app"
            className="flex items-center justify-center gap-2 font-medium"
          >
            <img src="/logo-text.png" alt="Beens" className="w-24" />
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex-col justify-center items-center text-center w-full max-w-sm">
            <img
              src="/embarrassed.svg"
              alt="success"
              className="h-24 mx-auto mb-4"
            />
            <h5 className="text-xl font-bold mt-2 mb-1">
              This email aleady exists!
            </h5>
            <p className="text-base text-zinc-700">
              Looks like you are already a user. We have got you covered. Please
              wait while we make the app live.
            </p>
            <a href="/">
              <Button variant={"outline"} className="mt-4">
                <ArrowLeft /> Register another account
              </Button>
            </a>
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <img
          src="/placeholder.svg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
}
