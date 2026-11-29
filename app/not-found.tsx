import Link from "next/link";
import { StatusIcon } from "./components/StatusIcon";

export default function NotFound() {
  return (
    <section className="container panel notfound reveal">
      <h1>
        <StatusIcon label="Operational" /> Page not found
      </h1>
      <p>This route does not exist, but the site itself is up and running.</p>
      <Link className="btn btn-primary" href="/">
        Return to homepage
      </Link>
    </section>
  );
}
