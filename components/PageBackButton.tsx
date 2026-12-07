
import { useRouter } from "next/router";
import { ArrowLeft } from "lucide-react";

export default function PageBackButton() {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/products");
    }
  }

  return (
    <button className="page-back-button" type="button" onClick={goBack}>
      <ArrowLeft size={16} aria-hidden="true" />
      Back
    </button>
  );
}
