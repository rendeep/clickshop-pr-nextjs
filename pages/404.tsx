import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="container inner-page empty-results">
      <h1>Page not found</h1>
      <p>The page you are looking for may have moved or no longer exists.</p>
      <Link href="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
