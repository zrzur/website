import { createEffect, createMemo, createSignal, For, on, onCleanup, onMount, Show, type JSX } from "solid-js";
import { AccountCard, AppIconView, BoxRow, ChannelHead, Composer, DateLine, MessageView, PageHead, Rail, Section, SideList, type Channel, type ListProps, type Person } from "./app-copy";
import "./app-copy.css";

/**
 * Parts of the app on the home page, drawn as the app draws them
 * (src/app-copy.tsx) and in its own words: a server with its voice room, a
 * channel to write in, an event to answer. The people and the server are made
 * up. Everything runs in the page; nothing is sent anywhere.
 *
 * Each scene stands on its own (styles: app-copy.css). Alone, it answers to the
 * person's clicks. A page can drive it with the optional props: when a prop
 * changes, the scene follows; the person can still click in between.
 */
type Words = (key: any) => string;
const face = (name: string) => `/assets/app/avatar-${name}.svg`;
const PEOPLE = { mira: ["scMira", face("10-teal")], sami: ["scSami", face("18-berry")], jonas: ["scJonas", face("13-royal")] } as const;
type Who = keyof typeof PEOPLE;
const YOU = face("05-amber");
/** The app's mark, as on the rail */
const mark = () => <svg viewBox="0 0 256 256" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M 84 78 L 172 78 C 181 78 187 81 193 88 L 226 124 C 237 136 237 148 226 159 L 210 175 C 199 186 185 186 175 176 L 166 167 C 162 163 157 161 150 161 L 106 161 C 99 161 94 163 90 167 L 81 176 C 71 186 57 186 46 175 L 30 159 C 19 148 19 136 30 124 L 63 88 C 69 81 75 78 84 78 Z M 68 126 C 70 113 78 104 89 104 C 102 103 112 112 115 125 C 117 132 112 135 107 131 C 101 126 96 122 91 122 C 85 122 80 126 75 131 C 70 135 67 132 68 126 Z M 188 126 C 186 113 178 104 167 104 C 154 103 144 112 141 125 C 139 132 144 135 149 131 C 155 126 160 122 165 122 C 171 122 176 126 181 131 C 186 135 189 132 188 126 Z" /></svg>;

/** A server's side list: people sit in the voice room, and a click on the room joins it */
export function VoiceScene(props: {
  t: Words;
  /** You are in the room */
  joined?: boolean;
  /** Who speaks: 0 to 2, any other number is nobody. Left out: they take turns */
  talking?: number;
  /** How many of the three friends are in the room; the next one arrives with a small rise */
  people?: number;
}): JSX.Element {
  const t = props.t;
  const [open, setOpen] = createSignal(props.joined ? "room" : "general");
  const [inside, setInside] = createSignal(!!props.joined);
  const [turn, setTurn] = createSignal(0);
  const [muted, setMuted] = createSignal(false);
  const [deafened, setDeafened] = createSignal(false);
  let list!: HTMLDivElement;
  let turns: ReturnType<typeof setInterval> | undefined;
  // how long the room has been in use: the page is prerendered at 12:05, then it runs
  const [seconds, setSeconds] = createSignal(725);
  let clock: ReturnType<typeof setInterval> | undefined;
  onMount(() => {
    clock = setInterval(() => setSeconds((n) => n + 1), 1000);
    if (inside()) join();
  });
  onCleanup(() => {
    clearInterval(turns);
    clearInterval(clock);
  });
  const time = () => {
    const [h, m, s] = [Math.floor(seconds() / 3600), Math.floor(seconds() / 60) % 60, seconds() % 60];
    return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(s).padStart(2, "0")}`;
  };
  // as in the app: who is speaking is known once you are in the room
  const speaks = (n: number) => inside() && (props.talking ?? turn()) === n;
  // one object for each person, so a change in one row leaves the others alone
  const first = props.people ?? 3;
  const friends: Person[] = (["mira", "sami", "jonas"] as const).map((who, n) => ({
    get name() { return t(PEOPLE[who][0]); },
    avatar: PEOPLE[who][1],
    get speaking() { return speaks(n); },
    // Jonas listens; his microphone opens when the page lets him speak
    get muted() { return n === 2 && !speaks(2); },
    get fresh() { return n >= first; },
  }));
  const you: Person = {
    get name() { return t("scYou"); },
    avatar: YOU,
    get muted() { return muted() || deafened(); },
    get deafened() { return deafened(); },
    fresh: !props.joined,
  };
  const people = createMemo(() => [...friends.slice(0, Math.max(0, props.people ?? 3)), ...(inside() ? [you] : [])]);
  const categories: ListProps["categories"] = [
    {
      get name() { return t("apTextChannels"); },
      channels: [
        { id: "general", get name() { return t("scGeneral"); }, icon: "hash" },
        { id: "clips", get name() { return t("scClips"); }, icon: "hash" },
      ],
    },
    {
      get name() { return t("apVoiceChannels"); },
      channels: [{ id: "room", get name() { return t("scRoom"); }, icon: "speaker-high", get people() { return people(); }, get time() { return time(); } }],
    },
  ];
  const join = () => {
    setInside(true);
    setOpen("room");
    clearInterval(turns);
    // Mira and Sami in turn, then a moment of quiet
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) turns = setInterval(() => setTurn((n) => (n === 0 ? 1 : n === 1 ? -1 : 0)), 1900);
    // the card grows over the list: keep the room in sight
    requestAnimationFrame(() => list.scrollTo({ top: list.scrollHeight }));
  };
  const leave = () => {
    clearInterval(turns);
    setTurn(0);
    setInside(false);
    setMuted(false);
    setDeafened(false);
    setOpen("general");
    list.scrollTo({ top: 0 });
  };
  createEffect(on(() => props.joined, (joined) => void (joined === undefined || joined === inside() || (joined ? join() : leave())), { defer: true }));
  const openChannel = (channel: Channel) => {
    if (channel.id === "room" && !inside()) join();
    else setOpen(channel.id);
  };
  return (
    <div class="az az-frame-side">
      <div class="az-window" classList={{ "is-in-call": inside() }}>
        <Rail logo={mark()} servers={[{ initials: t("scServerShort"), selected: true }, { initials: "LK" }, { initials: "OB" }]} />
        <SideList
          server={t("scServer")}
          banner="/assets/app/banner-city.webp"
          top={[{ icon: "calendar", name: t("apEvents"), count: 1 }, { icon: "hand-waving", name: t("apLobby") }]}
          categories={categories}
          selected={open()}
          joined={inside() ? "room" : undefined}
          onOpen={openChannel}
          listRef={(el) => (list = el)}
          mutedLabel={t("apMuted")}
          deafenedLabel={t("apDeafened")}
        />
        <AccountCard
          name={t("scYou")}
          status={t("apOnline")}
          avatar={YOU}
          dot="#55dcc8"
          words={{ mute: t("apMute"), unmute: t("apUnmute"), deafen: t("apDeafen"), undeafen: t("apUndeafen"), off: t("apNoVoice"), disconnect: t("apDisconnect"), connected: t("apConnected") }}
          call={inside() ? { where: `${t("scRoom")} / ${t("scServer")}`, muted: muted() || deafened(), deafened: deafened(), onMute: () => (deafened() ? setDeafened(false) : setMuted(!muted())), onDeafen: () => setDeafened(!deafened()), onLeave: leave } : undefined}
        />
      </div>
    </div>
  );
}

/** A channel to write in: it lives in the page and is gone on leaving */
export function ChatScene(props: {
  t: Words;
  tag: string;
  /** How many of the three messages are there; a new one comes in as in the app */
  shown?: number;
  /** The app's line above the box to write in: the next person is typing */
  typing?: boolean;
}): JSX.Element {
  const t = props.t;
  const [mine, setMine] = createSignal<{ text: string; at: Date }[]>([]);
  const [text, setText] = createSignal("");
  const [liked, setLiked] = createSignal(false);
  let list!: HTMLDivElement;
  const clock = (at: Date) => `${String(at.getHours()).padStart(2, "0")}:${String(at.getMinutes()).padStart(2, "0")}`;
  const send = () => {
    setMine((all) => [...all.slice(-20), { text: text().trim(), at: new Date() }]);
    setText("");
    toNewest();
  };
  const line = (who: Who) => ({ name: t(PEOPLE[who][0]), avatar: PEOPLE[who][1] });
  // the newest message stays in sight, as in the app
  const toNewest = () => requestAnimationFrame(() => list.scrollTo({ top: list.scrollHeight }));
  const first = props.shown ?? 3;
  const shown = () => props.shown ?? 3;
  onMount(toNewest);
  createEffect(on(shown, toNewest, { defer: true }));
  const writer = () => t(PEOPLE[(["mira", "sami", "jonas"] as const)[Math.max(0, shown())] ?? "sami"][0]);
  return (
    <div class="az">
      <div class="az-chat az-phone">
        <ChannelHead icon="hash" name={t("scGeneral")} topic={t("scTopic")} />
        <div class="az-messages" ref={list} role="log" tabindex="0" aria-label={t("scGeneral")} aria-live={props.shown === undefined ? undefined : "off"}>
          <div class="az-start"><b>{t("scGeneral")}</b><span>{t("apStart")}</span></div>
          <Show when={shown() > 0}><MessageView {...line("mira")} fresh={first < 1} time={`${t("apYesterday")} 19:38`} onReact={() => setLiked(!liked())} reactLabel={t("apReact")}>
            {t("scChat1")}
            <div class="az-reactions">
              <button type="button" class="az-reaction" aria-pressed={liked()} onClick={() => setLiked(!liked())}>
                <span>👍</span><b>{liked() ? 3 : 2}</b>
              </button>
            </div>
          </MessageView></Show>
          <Show when={shown() > 1}><MessageView {...line("sami")} fresh={first < 2} time={`${t("apYesterday")} 19:40`}>{t("scChat2")}</MessageView></Show>
          <Show when={shown() > 2}><MessageView {...line("jonas")} fresh={first < 3} time={`${t("apYesterday")} 19:41`} reply={{ ...line("sami"), text: t("scChat2") }}>{t("scChat3")}</MessageView></Show>
          <Show when={mine().length}>
            <DateLine>{new Intl.DateTimeFormat(props.tag, { day: "numeric", month: "long", year: "numeric", numberingSystem: "latn" }).format(mine()[0].at)}</DateLine>
          </Show>
          <For each={mine()}>
            {(own, i) => <MessageView name={t("scYou")} avatar={YOU} time={`${t("apToday")} ${clock(own.at)}`} tail={i() > 0} fresh>{own.text}</MessageView>}
          </For>
        </div>
        <Composer typing={props.typing ? t("apTyping").replace("{name}", writer()) : undefined} placeholder={t("apMessage").replace("{name}", t("scGeneral"))} send={t("apSend")} value={text()} onInput={setText} onSend={send} />
      </div>
    </div>
  );
}

type Answer = "going" | "maybe" | "no";

/** An event's own page: when, where, and your answer */
export function EventScene(props: {
  t: Words;
  tag: string;
  /** Your answer */
  answer?: Answer;
}): JSX.Element {
  const t = props.t;
  const [answer, setAnswer] = createSignal<Answer | undefined>(props.answer);
  createEffect(on(() => props.answer, (next) => void setAnswer(next), { defer: true }));
  // the prerendered page holds a fixed Thursday; the browser puts in the coming one
  const [start, setStart] = createSignal(new Date(Date.UTC(2027, 0, 7, 20)));
  const [here, setHere] = createSignal(false);
  onMount(() => {
    const next = new Date();
    next.setDate(next.getDate() + ((4 - next.getDay() + 7) % 7 || 7));
    next.setHours(20, 0, 0, 0);
    setHere(true);
    setStart(next);
  });
  const when = () =>
    new Intl.DateTimeFormat(props.tag === "en" ? "en-GB" : props.tag, { numberingSystem: "latn", weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: false, ...(here() ? {} : { timeZone: "UTC" }) }).format(start());
  const choices = [["going", "apGoing"], ["maybe", "apMaybe"], ["no", "apCantGo"]] as const;
  return (
    <div class="az">
      <div class="az-phone">
        <PageHead icon="calendar" back={t("apEvents")} />
        <div class="az-page">
          <div class="az-page-title" role="heading" aria-level="3">{t("scEvent")}</div>
          <Section title={t("apWhenWhere")}>
            <BoxRow icon="calendar" title={when()} />
            <BoxRow icon="speaker-high" title={t("scRoom")} note={t("apVoiceChannel")} />
            <BoxRow icon="eye" title={t("apEveryone")} />
            <BoxRow icon="users" title={t("scMira")} note={t("apOrganisers")} />
          </Section>
          <Section title={t("apYourAnswer")}>
            <div class="az-answer">
              <div class="az-question" id="az-question">{t("apWillYouCome")}</div>
              <div class="az-choices" role="group" aria-labelledby="az-question">
                <For each={choices}>
                  {([id, word]) => (
                    <button type="button" class="az-choice" aria-pressed={answer() === id} onClick={() => setAnswer(answer() === id ? undefined : id)}>
                      <Show when={id === "going" && answer() === "going"}><AppIconView name="ticket" size={16} /></Show>
                      {t(word)}
                    </button>
                  )}
                </For>
              </div>
              <Show when={answer()}><small role="status">{t("apAnyTime")}</small></Show>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

/** The commands for an own server, ready to copy */
export function Commands(props: { t: Words; lines: readonly string[] }): JSX.Element {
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
  return (
    <div class="sc sc-code" dir="ltr">
      <div>
        <span>bash</span>
        <Show when={able()}><button type="button" onClick={copy} aria-live="polite">{props.t(copied() ? "scCopied" : "scCopy")}</button></Show>
      </div>
      <pre tabindex="0"><code>{props.lines.join("\n")}</code></pre>
    </div>
  );
}
