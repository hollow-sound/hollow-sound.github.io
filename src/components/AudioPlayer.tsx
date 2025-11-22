import { createSignal, For, Show, onCleanup, onMount, createEffect } from "solid-js";
import { Play, Pause, Volume2 } from "lucide-solid";

interface AudioSample {
  name: string;
  description?: string;
  file: string;
}

interface AudioPlayerProps {
  samples: AudioSample[];
}

const AudioPlayer = (props: AudioPlayerProps) => {
  const [currentPlaying, setCurrentPlaying] = createSignal<number | null>(null);
  const [audioElements, setAudioElements] = createSignal<Record<number, HTMLAudioElement>>({});
  const [progress, setProgress] = createSignal<Record<number, number>>({});
  const [duration, setDuration] = createSignal<Record<number, number>>({});
  const [currentTime, setCurrentTime] = createSignal<Record<number, number>>({});
  const [metadataLoaded, setMetadataLoaded] = createSignal<Record<number, boolean>>({});

  const formatTime = (seconds: number): string => {
    if (isNaN(seconds) || seconds === 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const updateProgress = (index: number, audio: HTMLAudioElement) => {
    const current = audio.currentTime;
    const total = audio.duration;
    const progressPercent = (current / total) * 100;
    
    setProgress({ ...progress(), [index]: progressPercent });
    setCurrentTime({ ...currentTime(), [index]: current });
  };

  const handleSeek = (index: number, e: MouseEvent) => {
    const audios = audioElements();
    const audio = audios[index];
    if (!audio) return;

    const target = e.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * audio.duration;
    
    audio.currentTime = newTime;
    setCurrentTime({ ...currentTime(), [index]: newTime });
    setProgress({ ...progress(), [index]: percent * 100 });
  };

  const preloadAudio = (index: number, file: string) => {
    const audios = audioElements();
    if (audios[index]) return;

    const audio = new Audio(file);
    audio.preload = "metadata";
    
    audio.addEventListener("loadedmetadata", () => {
      setDuration({ ...duration(), [index]: audio.duration });
      setCurrentTime({ ...currentTime(), [index]: 0 });
      setMetadataLoaded({ ...metadataLoaded(), [index]: true });
    });

    audio.addEventListener("timeupdate", () => {
      updateProgress(index, audio);
    });

    audio.addEventListener("ended", () => {
      setCurrentPlaying(null);
      setProgress({ ...progress(), [index]: 0 });
      setCurrentTime({ ...currentTime(), [index]: 0 });
    });

    setAudioElements({ ...audios, [index]: audio });
  };

  const togglePlay = (index: number, file: string) => {
    const audios = audioElements();

    // Pause any currently playing audio
    if (currentPlaying() !== null && currentPlaying() !== index) {
      const prevAudio = audios[currentPlaying()!];
      if (prevAudio) {
        prevAudio.pause();
      }
    }

    // Get or create audio element
    let audio = audios[index];
    if (!audio) {
      preloadAudio(index, file);
      audio = audioElements()[index];
    }

    // Toggle playback
    if (currentPlaying() === index) {
      audio.pause();
      setCurrentPlaying(null);
    } else {
      audio.play();
      setCurrentPlaying(index);
    }
  };

  onMount(() => {
    props.samples.forEach((sample, idx) => {
      preloadAudio(idx, sample.file);
    });
  });

  onCleanup(() => {
    const audios = audioElements();
    Object.values(audios).forEach(audio => {
      audio.pause();
      audio.src = "";
    });
  });

  return (
    <div class="space-y-4">
      <h3 class="text-2xl font-bold text-base-content mb-4 flex items-center gap-2">
        <Volume2 size={24} class="text-primary" />
        Audio Samples
      </h3>
      <div class="space-y-3">
        <For each={props.samples}>
          {(sample, index) => (
            <div class="p-4 bg-base-200 rounded-lg border border-base-300 hover:border-primary/50 transition-colors">
              <div class="flex items-center gap-4 mb-3">
                <button
                  class="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-content rounded-full transition-colors shadow-lg shadow-primary/20"
                  onClick={() => togglePlay(index(), sample.file)}
                  aria-label={currentPlaying() === index() ? "Pause" : "Play"}
                >
                  {currentPlaying() === index() ? (
                    <Pause size={20} fill="currentColor" />
                  ) : (
                    <Play size={20} fill="currentColor" class="ml-0.5" />
                  )}
                </button>
                <div class="flex-1 min-w-0">
                  <h4 class="font-semibold text-base-content">{sample.name}</h4>
                  <Show when={sample.description}>
                    <p class="text-sm text-base-content/60 mt-0.5">{sample.description}</p>
                  </Show>
                </div>
                <div class="text-sm font-mono text-base-content/60 tabular-nums">
                  {formatTime(currentTime()[index()] || 0)} / {formatTime(duration()[index()] || 0)}
                </div>
              </div>
              
              {/* Progress bar */}
              <div 
                class="relative w-full h-2 bg-base-300 rounded-full cursor-pointer overflow-hidden group"
                onClick={(e) => handleSeek(index(), e)}
              >
                <div 
                  class="absolute inset-y-0 left-0 bg-primary transition-all duration-100 group-hover:bg-primary/80"
                  style={{ width: `${progress()[index()] || 0}%` }}
                />
                {/* Hover indicator */}
                <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div class="absolute inset-y-0 left-0 bg-primary/20" style={{ width: `${progress()[index()] || 0}%` }} />
                </div>
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  );
};

export default AudioPlayer;
