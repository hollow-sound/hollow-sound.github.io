import { For } from "solid-js";
import type { Component } from "solid-js";
import { SiInstagram, SiSpotify } from "solid-icons/si";

const socialLinks = [
  { platform: "Instagram", url: "https://instagram.com/thessholloway", icon: SiInstagram },
  // { platform: "Email", url: "mailto:thessholloway@gmail.com", icon: Mail },
  { platform: "Spotify", url: "https://open.spotify.com/show/3avgqZCGJEHOp6fDM7pJpK", icon: SiSpotify }
];
const SocialIcons: Component = () => {
  return (
    <div class="flex items-center gap-2">
      <For each={socialLinks}>
        {(link) => {
          const Icon = link.icon;
          return (
            <a
              href={link.url}
              target={link.platform !== "Email" ? "_blank" : undefined}
              rel={link.platform !== "Email" ? "noopener noreferrer" : undefined}
              class="w-9 h-9 flex items-center justify-center rounded-full bg-base-300/50 hover:bg-accent-blue/20 transition-colors duration-200"
              aria-label={link.platform}
            >
              <Icon size={16} class="text-base-content/70 hover:text-accent-blue transition-colors" />
            </a>
          );
        }}
      </For>
    </div>
  );
};

export default SocialIcons;
