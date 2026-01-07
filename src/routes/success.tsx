import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/success")({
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
            <img src="/star.svg" alt="success" className="h-28 mx-auto mb-2" />
            <h5 className="text-xl font-bold mt-2 mb-1">
              Your account is successfully created!
            </h5>
            <p className="text-base text-zinc-700">
              We have received your account details and will inform you when the
              app is live!
            </p>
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
