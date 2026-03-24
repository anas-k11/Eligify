import { Suspense } from "react";
import Verify from "@/components/verify/verifyPage";

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
      <Verify />
    </Suspense>
  );
}