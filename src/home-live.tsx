import { createSignal, For, onCleanup, onMount, Show, type JSX } from "solid-js";
import { ChatScene, EventScene, VoiceScene } from "./home-scenes";

/**
 * The living parts of the app on the home page, played by scrolling: the
 * further a card has come up, the further its scene has gone. Without script
 * or with reduced motion nothing drives them and each stands complete.
 * src/motion.ts sends the `scrub` event with the progress from 0 to 1.
 */
function Played(props: { class?: string; children: (at: () => number | undefined) => JSX.Element }): JSX.Element {
  const [at, setAt] = createSignal<number>();
  let box!: HTMLDivElement;
  onMount(() => {
    const go = (event: Event) => setAt((event as CustomEvent<number>).detail);
    box.addEventListener("scrub", go);
    onCleanup(() => box.removeEventListener("scrub", go));
  });
  return (
    <div class={`hp-live ${props.class ?? ""}`} ref={box} data-scrub=".62 -.3" data-play>
      {props.children(at)}
    </div>
  );
}
type T = (key: any) => string;
/** How many of `marks` the scene has passed; everything when nothing drives it */
const passed = (at: number | undefined, marks: readonly number[]) => (at === undefined ? undefined : marks.filter((m) => at >= m).length);

/** Friends come into the room one by one, then you join and hear them */
export const LiveVoice = (props: { t: T }) => (
  <Played class="hp-live-side">
    {(at) => <VoiceScene t={props.t} people={passed(at(), [0.06, 0.24, 0.42])} joined={at() === undefined ? undefined : at()! >= 0.62} />}
  </Played>
);
/** Someone types, the message arrives, the next one types */
export const LiveChat = (props: { t: T; tag: string }) => (
  <Played>
    {(at) => (
      <ChatScene
        t={props.t}
        tag={props.tag}
        shown={passed(at(), [0.2, 0.48, 0.76])}
        typing={at() === undefined ? undefined : [[0.05, 0.2], [0.32, 0.48], [0.6, 0.76]].some(([a, b]) => at()! >= a && at()! < b)}
      />
    )}
  </Played>
);
/** The evening is planned, you say that you come */
export const LiveEvent = (props: { t: T; tag: string }) => (
  <Played>{(at) => <EventScene t={props.t} tag={props.tag} answer={at() !== undefined && at()! >= 0.55 ? "going" : undefined} />}</Played>
);

/** The commands for an own server: written line by line, always ready to copy */
export function LiveCommands(props: { t: T; lines: readonly string[] }) {
  const [copied, setCopied] = createSignal(false);
  const [able, setAble] = createSignal(false);
  onMount(() => setAble(!!navigator.clipboard));
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.lines.join("\n"));
    } catch {
      return; // the browser said no: the lines can still be selected
    }
    setCopied(true);
    clearTimeout(timer);
    timer = setTimeout(() => setCopied(false), 1800);
  };
  const letters = props.lines.reduce((n, line) => n + line.length, 0);
  return (
    <Played>
      {(at) => {
        const written = () => (at() === undefined ? letters : Math.round(Math.min(1, at()! / 0.8) * letters));
        const before = (n: number) => props.lines.slice(0, n).reduce((sum, line) => sum + line.length, 0);
        return (
          <div class="hp-code" dir="ltr">
            <div class="hp-code-head">
              <span>bash</span>
              <Show when={able()}>
                <button type="button" onClick={copy} aria-live="polite">{props.t(copied() ? "scCopied" : "scCopy")}</button>
              </Show>
            </div>
            {/* the whole text is always there; only its last part is not visible yet */}
            <pre tabindex="0"><code>
              <For each={props.lines}>
                {(line, n) => {
                  const shown = () => Math.max(0, Math.min(line.length, written() - before(n())));
                  return (
                    <span class="hp-code-line" classList={{ "is-writing": shown() > 0 && shown() < line.length }}>
                      <span>{line.slice(0, shown())}</span><span class="hp-code-later">{line.slice(shown())}</span>{"\n"}
                    </span>
                  );
                }}
              </For>
            </code></pre>
          </div>
        );
      }}
    </Played>
  );
}
