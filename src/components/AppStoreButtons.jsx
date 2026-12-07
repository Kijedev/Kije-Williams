import PlaystoreIcon from "../Image/google-playstore.png"
import AppleIcon from "../Image/apple-store.png"

const storeLinks = {
  customer: {
    appStore: "https://apps.apple.com/ng/search?term=Pumpnow",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.kijeosowo23.pumpay",
  },
  driver: {
    appStore: "https://apps.apple.com/ng/search?term=Pumpnow%20Driver",
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.kijeosowo23.pumpay",
  },
};

const stores = (links) => [
  {
    name: "App Store",
    eyebrow: "Download on the",
    href: links.appStore,
    logo: AppleIcon,
    alt: "Apple App Store logo",
  },
  {
    name: "Google Play",
    eyebrow: "GET IT ON",
    href: links.googlePlay,
    logo: PlaystoreIcon,
    alt: "Google Play logo",
  },
];

const AppStoreButtons = ({ app }) => (
  <div className="mt-8 flex flex-wrap gap-4">
    {stores(storeLinks[app]).map((store) => (
      <a
        key={store.name}
        href={store.href || undefined}
        target={store.href ? "_blank" : undefined}
        rel={store.href ? "noopener noreferrer" : undefined}
        aria-disabled={!store.href}
        title={store.href ? `Download on ${store.name}` : `Add the ${app} app's ${store.name} listing URL in AppStoreButtons.jsx`}
        className={`flex min-w-52 items-center gap-3 rounded-xl border border-white/15 bg-[#111] px-4 py-3 transition-colors ${
          store.href
            ? "hover:border-[#42A771] hover:bg-white/5"
            : "cursor-not-allowed opacity-70"
        }`}
      >
        <img
          src={store.logo}
          alt={store.alt}
          className="h-8 w-8 object-contain"
        />
        <span className="flex flex-col leading-tight text-white">
          <span className="text-[10px] text-neutral-400">{store.eyebrow}</span>
          <span className="text-base font-medium">{store.name}</span>
        </span>
      </a>
    ))}
  </div>
);

export default AppStoreButtons;
