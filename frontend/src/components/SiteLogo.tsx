import { Link } from "react-router-dom";

const SiteLogo = () => (
  <Link
    to="/"
    className="inline-flex min-h-11 items-center rounded min-[360px]:whitespace-nowrap font-display text-lg font-bold uppercase leading-none tracking-wide text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-[22px]"
  >
    Bhakti Gurukul
  </Link>
);

export default SiteLogo;
