import { createSignal, For, Show } from "solid-js";
import ProductionCard from "./ProductionCard";

interface Production {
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

interface ProductionsGridProps {
  productions: Production[];
}

const ProductionsGrid = (props: ProductionsGridProps) => {
  const [selectedTag, setSelectedTag] = createSignal<string | null>(null);
  const [selectedRoleType, setSelectedRoleType] = createSignal<string | null>(null);
  
  const allTags = () => {
    const tags = new Set<string>();
    props.productions.forEach(prod => {
      prod.tags?.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  };
  
  const filteredProductions = () => {
    let filtered = props.productions;
    
    const tag = selectedTag();
    if (tag) {
      filtered = filtered.filter(prod => prod.tags?.includes(tag));
    }
    
    const roleType = selectedRoleType();
    if (roleType) {
      filtered = filtered.filter(prod => {
        if (roleType === "both") return prod.roleType === "both";
        return prod.roleType === roleType || prod.roleType === "both";
      });
    }
    
    return filtered;
  };
  
  return (
    <div>
      {/* Filters section with better styling */}
      <div class="bg-base-200 rounded-xl p-6 border border-base-300 mb-12 shadow-sm">
        {/* Role Type Filters */}
        <div class="mb-6 last:mb-0">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-1 h-6 bg-primary rounded-full"></div>
            <h3 class="text-sm font-bold text-base-content uppercase tracking-wider">Filter by Role</h3>
          </div>
          <div class="flex flex-wrap gap-2">
            <button
              class={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                !selectedRoleType() 
                  ? "bg-primary text-primary-content shadow-lg shadow-primary/30 scale-105" 
                  : "bg-base-100 text-base-content border border-base-300 hover:bg-base-300 hover:border-primary/30"
              }`}
              onClick={() => setSelectedRoleType(null)}
            >
              All Roles
            </button>
            <button
              class={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                selectedRoleType() === "designer" 
                  ? "bg-primary text-primary-content shadow-lg shadow-primary/30 scale-105" 
                  : "bg-base-100 text-base-content border border-base-300 hover:bg-base-300 hover:border-primary/30"
              }`}
              onClick={() => setSelectedRoleType("designer")}
            >
              Designer
            </button>
            <button
              class={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                selectedRoleType() === "engineer" 
                  ? "bg-primary text-primary-content shadow-lg shadow-primary/30 scale-105" 
                  : "bg-base-100 text-base-content border border-base-300 hover:bg-base-300 hover:border-primary/30"
              }`}
              onClick={() => setSelectedRoleType("engineer")}
            >
              Engineer
            </button>
            <button
              class={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                selectedRoleType() === "both" 
                  ? "bg-primary text-primary-content shadow-lg shadow-primary/30 scale-105" 
                  : "bg-base-100 text-base-content border border-base-300 hover:bg-base-300 hover:border-primary/30"
              }`}
              onClick={() => setSelectedRoleType("both")}
            >
              Both
            </button>
          </div>
        </div>

        {/* Tag Filters */}
        <Show when={allTags().length > 0}>
          <div class="pt-6 border-t border-base-300">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-1 h-6 bg-accent rounded-full"></div>
              <h3 class="text-sm font-bold text-base-content uppercase tracking-wider">Filter by Genre</h3>
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                class={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  !selectedTag() 
                    ? "bg-accent text-accent-content shadow-lg shadow-accent/30 scale-105" 
                    : "bg-base-100 text-base-content border border-base-300 hover:bg-base-300 hover:border-accent/30"
                }`}
                onClick={() => setSelectedTag(null)}
              >
                All Genres
              </button>
              <For each={allTags()}>
                {(tag) => (
                  <button
                    class={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                      selectedTag() === tag 
                        ? "bg-accent text-accent-content shadow-lg shadow-accent/30 scale-105" 
                        : "bg-base-100 text-base-content border border-base-300 hover:bg-base-300 hover:border-accent/30"
                    }`}
                    onClick={() => setSelectedTag(tag)}
                  >
                    {tag}
                  </button>
                )}
              </For>
            </div>
          </div>
        </Show>
      </div>
      
      {/* Results count */}
      <div class="mb-6 flex items-center justify-between">
        <p class="text-base-content/60 text-sm">
          Showing <span class="font-semibold text-base-content">{filteredProductions().length}</span> {filteredProductions().length === 1 ? 'production' : 'productions'}
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <For each={filteredProductions()}>
          {(production) => (
            <ProductionCard {...production} />
          )}
        </For>
      </div>
      
      <Show when={filteredProductions().length === 0}>
        <div class="text-center py-20 bg-base-200 rounded-xl border border-base-300">
          <div class="text-6xl mb-4">🎭</div>
          <p class="text-xl font-semibold text-base-content mb-2">No productions found</p>
          <p class="text-base-content/60">Try adjusting your filters to see more results</p>
        </div>
      </Show>
    </div>
  );
};

export default ProductionsGrid;
