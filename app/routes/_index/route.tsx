import type { MetaFunction } from "@remix-run/node";

import Logo from "~/components/Logo";
import Hero from "~/components/Hero";
import List from "~/components/List";
import CardGrid from "~/components/CardGrid";
import UserGrid from "~/components/UserGrid";

import { AdaptiveLayout } from "~/components/adaptive-ui/Layout/AdaptiveLayout";
import { Heading } from "~/components/adaptive-ui/Text/Heading";
import { Header } from "~/components/adaptive-ui/Layout/Header";
import { Footer } from "~/components/adaptive-ui/Layout/Footer";

const description =
  "We're a community of developers and students centered around creating user-friendly applications and developer resources.";

export const meta: MetaFunction = () => {
  return [
    { title: "Plexi Development" },
    { name: "description", content: description },
    { property: "og:title", content: "Plexi Development" },
    { property: "og:description", content: description },
    { property: "og:image", content: "/logo.webp" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: "Plexi Development" },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "/logo.webp" },
  ];
};

const links = [
  { url: "https://twitter.com/plexidev", label: "Twitter" },
  { url: "https://youtube.com/c/truexpixels", label: "YouTube" },
  { url: "https://github.com/plexidev", label: "GitHub" },
  { url: "https://discord.gg/plexidev", label: "Discord" },
];

export default function Index() {
  return (
    <AdaptiveLayout dots={{ seed: "gggg" }}>
      <Header logo={<Logo />} links={links} />
      <Hero />
      <List />
      <Heading text="Meet The Team" highlight="Team" />
      <UserGrid />
      <Heading text="Major Projects" highlight="Projects" />
      <CardGrid />
      <Footer logo={<Logo />} links={links} />
    </AdaptiveLayout>
  );
}
