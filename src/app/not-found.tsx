import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NexproLogo } from "@/components/shared/NexproLogo";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7FA] px-5 py-20 text-center">
      <Container className="max-w-xl">
        <div className="mb-8 flex justify-center">
          <Link href="/en">
            <NexproLogo />
          </Link>
        </div>

        <p className="font-heading text-6xl font-extrabold text-[#DB192E] sm:text-7xl">
          404
        </p>
        <h1 className="mt-4 font-heading text-2xl font-bold text-[#112E4B] sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-[#64748B]">
          The page or service you are looking for could not be found. It may have
          been moved or the URL is incorrect.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/en"
            className="inline-flex items-center gap-2 rounded-lg bg-[#112E4B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#071522]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/en/services"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#112E4B] transition-colors hover:border-[#112E4B]"
          >
            <span>View Services</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}
