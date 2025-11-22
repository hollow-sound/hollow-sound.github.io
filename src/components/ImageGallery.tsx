import { createSignal, For, Show } from "solid-js";

interface GalleryImage {
  url: string;
  alt: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
}

export default function ImageGallery(props: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = createSignal<number | null>(null);

  const openModal = (index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedIndex(null);
    document.body.style.overflow = "auto";
  };

  const nextImage = () => {
    const current = selectedIndex();
    if (current !== null) {
      setSelectedIndex((current + 1) % props.images.length);
    }
  };

  const prevImage = () => {
    const current = selectedIndex();
    if (current !== null) {
      setSelectedIndex((current - 1 + props.images.length) % props.images.length);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (selectedIndex() === null) return;
    
    switch (e.key) {
      case "Escape":
        closeModal();
        break;
      case "ArrowRight":
        nextImage();
        break;
      case "ArrowLeft":
        prevImage();
        break;
    }
  };

  return (
    <>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <For each={props.images}>
          {(image, index) => (
            <button
              class="group relative aspect-[4/3] overflow-hidden rounded-lg bg-base-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
              onClick={() => openModal(index())}
              aria-label={`View ${image.alt}`}
            >
              <img
                src={image.url}
                alt={image.alt}
                class="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-base-300/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-4 left-4 right-4">
                  <p class="text-base-100 text-sm font-medium">{image.alt}</p>
                </div>
              </div>
              <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg class="w-12 h-12 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                </svg>
              </div>
            </button>
          )}
        </For>
      </div>

      <Show when={selectedIndex() !== null}>
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in"
          onClick={closeModal}
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          <button
            class="absolute top-4 right-4 p-2 rounded-lg bg-base-100/10 hover:bg-base-100/20 text-white transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              closeModal();
            }}
            aria-label="Close modal"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            class="absolute left-4 p-3 rounded-lg bg-base-100/10 hover:bg-base-100/20 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed z-10"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            disabled={props.images.length <= 1}
            aria-label="Previous image"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            class="absolute right-4 p-3 rounded-lg bg-base-100/10 hover:bg-base-100/20 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed z-10"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            disabled={props.images.length <= 1}
            aria-label="Next image"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            class="relative max-w-7xl max-h-[90vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Show when={selectedIndex() !== null && props.images[selectedIndex()!]}>
              {(image) => (
                <>
                  <img
                    src={image().url}
                    alt={image().alt}
                    class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                  />
                  <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-b-lg">
                    <p class="text-white text-center text-sm font-medium">{image().alt}</p>
                    <p class="text-white/70 text-center text-xs mt-1">
                      {selectedIndex()! + 1} / {props.images.length}
                    </p>
                  </div>
                </>
              )}
            </Show>
          </div>

          <div class="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            <For each={props.images}>
              {(_, index) => (
                <button
                  class={`w-2 h-2 rounded-full transition-all ${
                    index() === selectedIndex() 
                      ? "bg-white w-8" 
                      : "bg-white/40 hover:bg-white/60"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIndex(index());
                  }}
                  aria-label={`Go to image ${index() + 1}`}
                />
              )}
            </For>
          </div>
        </div>
      </Show>
    </>
  );
}
