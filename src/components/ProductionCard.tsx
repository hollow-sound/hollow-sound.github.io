import { Show } from "solid-js";
import { Calendar, MapPin, Briefcase } from "lucide-solid";

interface ProductionCardProps {
  title: string;
  venue: string;
  role: string;
  roleType: "designer" | "engineer" | "both";
  date: string;
  description: string;
  playbill: string;
  slug: string;
  tags?: string[];
}

const ProductionCard = (props: ProductionCardProps) => {
  const getRoleBadges = () => {
    if (props.roleType === "both") {
      return [
        { label: "Designer", color: "bg-primary/20 text-primary border-primary/30" },
        { label: "Engineer", color: "bg-accent/20 text-accent border-accent/30" }
      ];
    } else if (props.roleType === "designer") {
      return [{ label: "Designer", color: "bg-primary/20 text-primary border-primary/30" }];
    } else {
      return [{ label: "Engineer", color: "bg-accent/20 text-accent border-accent/30" }];
    }
  };

  return (
    <a 
      href={`/productions/${props.slug}`}
      class="group block bg-base-100 border border-base-300 rounded-lg overflow-hidden hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-150"
    >
      <figure class="relative h-64 overflow-hidden bg-base-200">
        <img 
          src={props.playbill} 
          alt={props.title}
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-base-300/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Role Badges */}
        <div class="absolute top-3 right-3 flex flex-col gap-2">
          {getRoleBadges().map(badge => (
            <span class={`px-3 py-1 text-xs font-semibold rounded-full border backdrop-blur-sm ${badge.color}`}>
              {badge.label}
            </span>
          ))}
        </div>
      </figure>
      <div class="p-6">
        <h2 class="text-2xl font-bold text-base-content mb-4 group-hover:text-primary transition-colors">
          {props.title}
        </h2>
        
        <div class="flex flex-col gap-2.5 text-sm text-base-content/60 mb-4">
          <div class="flex items-center gap-2">
            <MapPin size={16} class="text-primary/70" />
            <span>{props.venue}</span>
          </div>
          <div class="flex items-center gap-2">
            <Briefcase size={16} class="text-primary/70" />
            <span>{props.role}</span>
          </div>
          <div class="flex items-center gap-2">
            <Calendar size={16} class="text-primary/70" />
            <span>{props.date}</span>
          </div>
        </div>
        
        <p class="text-base-content/70 line-clamp-3 mb-4 text-[15px] leading-relaxed">{props.description}</p>
        
        <Show when={props.tags && props.tags.length > 0}>
          <div class="flex flex-wrap gap-2">
            {props.tags!.map(tag => (
              <span class="px-2.5 py-1 text-xs font-medium bg-primary/10 text-primary rounded border border-primary/20">
                {tag}
              </span>
            ))}
          </div>
        </Show>
      </div>
    </a>
  );
};

export default ProductionCard;
