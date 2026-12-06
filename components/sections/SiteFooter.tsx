import { agency, business, navItems } from "@/data/business";
import { allImages } from "@/data/images";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Wordmark } from "@/components/ui/Wordmark";

export function SiteFooter() {
  const photographers = Array.from(
    new Map(allImages.map((img) => [img.photographer, img])).values(),
  );

  return (
    <footer className="bg-navy-deep text-ice/75 pt-16 pb-10">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
        <div className="border-paper/10 grid gap-10 border-b pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark className="text-[1.6rem]" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              {business.tagline} Indoor pickleball in {business.location.area},
              Trinidad.
            </p>
            <a
              href={business.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper hover:text-orange mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold transition-colors"
            >
              <InstagramIcon className="size-5" />
              {business.instagram.handle}
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="eyebrow text-ice/65 mb-4 text-[0.65rem]">Explore</p>
            <ul className="space-y-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="hover:text-paper inline-flex min-h-9 items-center text-sm transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow text-ice/65 mb-4 text-[0.65rem]">
              About this website
            </p>
            <p className="text-sm leading-relaxed">
              This is a prospective website concept, created to show what a
              modern digital experience could look like for {business.name}.
              It was not commissioned or approved by {business.name}. Booking
              features are a demonstration only: no reservations are made and
              no payments are taken.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 text-xs md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <p className="text-paper/90 font-semibold">{agency.credit}</p>
            <p>
              {business.name} · {business.location.area}, Trinidad
            </p>
          </div>
          <p className="text-ice/65 max-w-xl leading-relaxed md:text-right">
            Illustrative photography from Unsplash by{" "}
            {photographers.map((img, i) => (
              <span key={img.photographer}>
                <a
                  href={img.photographerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper underline-offset-2 hover:underline"
                >
                  {img.photographer}
                </a>
                {i < photographers.length - 2
                  ? ", "
                  : i === photographers.length - 2
                    ? " and "
                    : "."}
              </span>
            ))}{" "}
            No photo shows the PickleHaus facility.
          </p>
        </div>
      </div>
    </footer>
  );
}
