import { createSignal, Show } from "solid-js";
import { Send } from "lucide-solid";

const ContactForm = () => {
  const [name, setName] = createSignal("");
  const [email, setEmail] = createSignal("");
  const [message, setMessage] = createSignal("");
  const [status, setStatus] = createSignal<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = createSignal("");

  const accessKey = "c75b78a2-8e09-46e4-af41-74a4504eb2a2";

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: name(),
          email: email(),
          message: message(),
        }),
      });

      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage("Failed to send message. Please try again.");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("An error occurred. Please try again later.");
    }
  };

  return (
    <form onSubmit={handleSubmit} class="space-y-6 max-w-2xl mx-auto">
      <div class="space-y-2">
        <label class="block text-steel-300 font-medium text-sm">Name</label>
        <input
          type="text"
          placeholder="Your name"
          class="w-full px-4 py-3 bg-steel-800 border border-steel-700 rounded-lg text-steel-100 placeholder-steel-500 focus:outline-none focus:border-steel-500 focus:ring-2 focus:ring-steel-500/20 transition-all"
          value={name()}
          onInput={(e) => setName(e.currentTarget.value)}
          required
        />
      </div>

      <div class="space-y-2">
        <label class="block text-steel-300 font-medium text-sm">Email</label>
        <input
          type="email"
          placeholder="your.email@example.com"
          class="w-full px-4 py-3 bg-steel-800 border border-steel-700 rounded-lg text-steel-100 placeholder-steel-500 focus:outline-none focus:border-steel-500 focus:ring-2 focus:ring-steel-500/20 transition-all"
          value={email()}
          onInput={(e) => setEmail(e.currentTarget.value)}
          required
        />
      </div>

      <div class="space-y-2">
        <label class="block text-steel-300 font-medium text-sm">Message</label>
        <textarea
          class="w-full px-4 py-3 bg-steel-800 border border-steel-700 rounded-lg text-steel-100 placeholder-steel-500 focus:outline-none focus:border-steel-500 focus:ring-2 focus:ring-steel-500/20 transition-all h-32 resize-none"
          placeholder="Tell me about your project..."
          value={message()}
          onInput={(e) => setMessage(e.currentTarget.value)}
          required
        ></textarea>
      </div>

      <Show when={status() === "error"}>
        <div class="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400">
          <span>{errorMessage()}</span>
        </div>
      </Show>

      <Show when={status() === "success"}>
        <div class="p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400">
          <span>Message sent successfully! I'll get back to you soon.</span>
        </div>
      </Show>

      <button
        type="submit"
        class="w-full px-8 py-4 bg-steel-600 hover:bg-steel-500 text-white rounded-xl font-semibold transition-all duration-200 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        disabled={status() === "loading"}
      >
        <Show when={status() === "loading"}>
          <span class="inline-block w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
        </Show>
        <Show when={status() !== "loading"}>
          <Send size={20} />
        </Show>
        {status() === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default ContactForm;
