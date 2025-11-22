import { For } from "solid-js";
import type { Component } from "solid-js";
import { Linkedin, Instagram, Mail, Github } from "lucide-solid";

interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

interface SocialLinksProps {
  links: SocialLink[];
}

const getIcon = (icon: string) => {
  // TODO: Replace with the other icon pack because lucide is deprecating these branded ones
  const icons: Record<string, any> = {
    linkedin: Linkedin,
    instagram: Instagram,
    email: Mail,
    github: Github,
  };
  return icons[icon] || Mail;
};

const SocialLinks: Component<SocialLinksProps> = (props) => {
  return (
    <div class="flex flex-col items-center gap-8 my-16">
      <h2 class="text-3xl font-bold text-steel-100">Connect With Me</h2>

      <div class="flex flex-wrap justify-center gap-6">
        <For each={props.links}>
          {(link) => {
            const Icon = link.icon ? getIcon(link.icon) : null;
            return (
              <a
                href={link.url}
                target={link.platform !== "Email" ? "_blank" : undefined}
                rel={link.platform !== "Email" ? "noopener noreferrer" : undefined}
                class="group flex flex-col items-center gap-3 p-6 bg-steel-800 hover:bg-steel-700 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent-blue/20 min-w-[140px]"
              >
                {Icon && (
                  <div class="w-12 h-12 flex items-center justify-center bg-steel-700 group-hover:bg-accent-blue rounded-full transition-colors duration-300">
                    <Icon size={24} class="text-steel-100" />
                  </div>
                )}
                <span class="text-lg font-semibold text-steel-100 group-hover:text-accent-blue transition-colors duration-300">
                  {link.platform}
                </span>
              </a>
            );
          }}
        </For>
      </div>
    </div>
  );
};

export default SocialLinks;
