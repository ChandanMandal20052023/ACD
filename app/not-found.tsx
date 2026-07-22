import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 py-12 text-center">
      <span className="text-6xl font-extrabold text-brand-600">404</span>
      <h1 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-6">
        <Button href="/">Return to Home</Button>
      </div>
    </div>
  );
}
