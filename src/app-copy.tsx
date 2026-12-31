import { createUniqueId, For, Show, type JSX } from "solid-js";
import { appIcons, type AppIcon } from "./app-icons";

/**
 * The app's own parts in HTML, measure for measure: the server's side list with
 * the rail and the account card, a channel, an event's page. Every size and
 * colour is the native desktop app's, taken from its code;
 * the styles are in app-copy.css. They only draw; what they show and what a
 * click does comes from home-scenes.tsx.
 */
export function AppIconView(props: { name: AppIcon; size?: number }): JSX.Element {
  const id = `az-cut-${createUniqueId()}`;
  return (
    <svg
      class="az-icon"
      width={props.size ?? 20}
      height={props.size ?? 20}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      innerHTML={appIcons[props.name].replaceAll("ID", id)}
    />
  );
}

/** A person's picture; with a presence dot cut into its corner on the account card */
export function Avatar(props: { src: string; size: number; dot?: string }): JSX.Element {
  const id = `az-dot-${createUniqueId()}`;
  // the app's own arithmetic for the dot (Avatar.tsx)
  const scale = () => Math.min(1, (props.size <= 32 ? props.size * 0.27 : 8.6 + (props.size - 32) * 0.16) / ((props.size * 10) / 32));
  const r = () => 5 * scale();
  const gap = () => (Math.min(4, Math.max(2, props.size * 0.05)) * 32) / props.size;
  return (
    <Show when={props.dot} fallback={<img class="az-avatar" src={props.src} width={props.size} height={props.size} alt="" draggable={false} />}>
      <svg class="az-avatar" width={props.size} height={props.size} viewBox="0 0 32 32" aria-hidden="true">
        <mask id={id}>
          <circle cx="16" cy="16" r="16" fill="#fff" />
          <circle cx={32 - r()} cy={32 - r()} r={r() + gap()} fill="#000" />
        </mask>
        <image href={props.src} width="32" height="32" mask={`url(#${id})`} />
        <circle cx={32 - r()} cy={32 - r()} r={r()} fill={props.dot} />
      </svg>
    </Show>
  );
}

/* ---- the side list ---- */
export type Person = { name: string; avatar: string; speaking?: boolean; muted?: boolean; deafened?: boolean; /** Comes in with a small rise */ fresh?: boolean };
export type Channel = { id: string; name: string; icon: AppIcon; people?: Person[]; /** How long the call runs, "12:05" */ time?: string };
export type ListProps = {
  server: string;
  banner: string;
  /** Left of the name: the mark of an official server */
  mark?: JSX.Element;
  top: { icon: AppIcon; name: string; count?: number }[];
  categories: { name: string; channels: Channel[] }[];
  selected?: string;
  /** The room you are in: its loudspeaker is lit */
  joined?: string;
  onOpen?: (channel: Channel) => void;
  listRef?: (list: HTMLDivElement) => void;
  mutedLabel?: string;
  deafenedLabel?: string;
};

export function SideList(props: ListProps): JSX.Element {
  return (
    <div class="az-side">
      <div class="az-banner">
        <img src={props.banner} alt="" draggable={false} />
        <div class="az-banner-row">
          {props.mark}
          <strong>{props.server}</strong>
          <AppIconView name="caret-down" size={18} />
        </div>
      </div>
      <div class="az-list" ref={(el) => props.listRef?.(el)}>
        <For each={props.top}>{(row) => <div class="az-row az-pin"><AppIconView name={row.icon} /><span>{row.name}</span><Show when={row.count}><i class="az-pill">{row.count}</i></Show></div>}</For>
        <For each={props.categories}>
          {(category) => (
            <div class="az-category">
              <div class="az-category-name"><span>{category.name}</span><AppIconView name="caret-down" size={12} /></div>
              <For each={category.channels}>
                {(channel) => (
                  <div class="az-channel">
                    <button
                      type="button"
                      class="az-row"
                      classList={{ "is-selected": props.selected === channel.id, "is-joined": props.joined === channel.id }}
                      aria-pressed={props.selected === channel.id}
                      onClick={() => props.onOpen?.(channel)}
                    >
                      <AppIconView name={channel.icon} />
                      <span>{channel.name}</span>
                      <Show when={channel.people?.length}>
                        <span class="az-room-end"><Show when={channel.time}><time>{channel.time}</time></Show><i class="az-count">{channel.people!.length}</i></span>
                      </Show>
                    </button>
                    <span class="az-tools" aria-hidden="true"><i><AppIconView name="user-plus" size={16} /></i><i><AppIconView name="gear-six" size={16} /></i></span>
                    <Show when={channel.people?.length}>
                      <ul class="az-people">
                        <For each={channel.people}>
                          {(person) => (
                            <li classList={{ "is-speaking": person.speaking, "is-fresh": person.fresh }}>
                              <Avatar src={person.avatar} size={24} />
                              <span>{person.name}</span>
                              <Show when={person.muted}><span class="az-state" role="img" aria-label={props.mutedLabel}><AppIconView name="call-mic-off" size={16} /></span></Show>
                              <Show when={person.deafened}><span class="az-state" role="img" aria-label={props.deafenedLabel}><AppIconView name="call-headphones-off" size={16} /></span></Show>
                            </li>
                          )}
                        </For>
                      </ul>
                    </Show>
                  </div>
                )}
              </For>
            </div>
          )}
        </For>
      </div>
    </div>
  );
}

/** The narrow column of servers; one without a picture shows its initials */
export function Rail(props: { logo: JSX.Element; servers: { initials: string; picture?: string; selected?: boolean }[] }): JSX.Element {
  return (
    <div class="az-rail" aria-hidden="true">
      <div class="az-rail-entry"><span class="az-home">{props.logo}</span></div>
      <div class="az-rail-line" />
      <For each={props.servers}>
        {(server) => (
          <div class="az-rail-entry" classList={{ "is-selected": server.selected }}>
            <span class="az-server">{server.picture ? <img src={server.picture} alt="" /> : server.initials}</span>
          </div>
        )}
      </For>
      <div class="az-rail-entry"><AppIconView name="plus" size={30} /></div>
      <div class="az-rail-entry"><AppIconView name="compass" size={24} /></div>
    </div>
  );
}

export type AccountProps = {
  name: string;
  status: string;
  avatar: string;
  dot: string;
  words: Record<"mute" | "unmute" | "deafen" | "undeafen" | "off" | "disconnect" | "connected", string>;
  /** In a room: where, and what the buttons do */
  call?: { where: string; muted: boolean; deafened: boolean; onMute: () => void; onDeafen: () => void; onLeave: () => void };
};

/** The card over the foot of the rail and the list: you, and the call you are in */
export function AccountCard(props: AccountProps): JSX.Element {
  return (
    <div class="az-account">
      <Show when={props.call}>
        {(call) => (
          <div class="az-voice">
            <div class="az-voice-head">
              <div class="az-voice-where" role="status">
                <span><i class="az-signal" aria-hidden="true"><i /><i /><i /></i>{props.words.connected}</span>
                <small>{call().where}</small>
              </div>
              <button type="button" class="az-control is-danger" aria-label={props.words.disconnect} title={props.words.disconnect} onClick={() => call().onLeave()}>
                <AppIconView name="call-end" />
              </button>
            </div>
            <div class="az-voice-tiles" aria-hidden="true">
              <span><AppIconView name="call-camera-off" /></span>
              <span><AppIconView name="call-share" /></span>
              <span><AppIconView name="activities" /></span>
              <span><AppIconView name="music-note" /></span>
            </div>
          </div>
        )}
      </Show>
      <div class="az-you">
        <Avatar src={props.avatar} size={40} dot={props.dot} />
        <div class="az-you-words"><b>{props.name}</b><small>{props.status}</small></div>
        <div class="az-controls">
          <span class="az-control" aria-hidden="true"><AppIconView name="at" /></span>
          <button
            type="button"
            class="az-control"
            classList={{ "is-danger": props.call?.muted }}
            aria-disabled={!props.call}
            aria-pressed={props.call?.muted}
            aria-label={props.call ? props.words[props.call.muted ? "unmute" : "mute"] : props.words.mute}
            title={props.call ? undefined : props.words.off}
            onClick={() => props.call?.onMute()}
          >
            <AppIconView name={props.call?.muted ? "microphone-slash" : "microphone"} />
          </button>
          <span class="az-control az-chevron" aria-hidden="true"><AppIconView name="caret-up" size={12} /></span>
          <button
            type="button"
            class="az-control"
            classList={{ "is-danger": props.call?.deafened }}
            aria-disabled={!props.call}
            aria-pressed={props.call?.deafened}
            aria-label={props.call ? props.words[props.call.deafened ? "undeafen" : "deafen"] : props.words.deafen}
            title={props.call ? undefined : props.words.off}
            onClick={() => props.call?.onDeafen()}
          >
            <AppIconView name={props.call?.deafened ? "headphones-slash" : "headphones"} />
          </button>
          <span class="az-control az-chevron" aria-hidden="true"><AppIconView name="caret-up" size={12} /></span>
          <span class="az-control" aria-hidden="true"><AppIconView name="gear-six" /></span>
        </div>
      </div>
    </div>
  );
}

/* ---- a channel ---- */
export function ChannelHead(props: { icon: AppIcon; name: string; topic: string }): JSX.Element {
  return (
    <div class="az-head">
      <span class="az-back" aria-hidden="true"><AppIconView name="arrow-left" /></span>
      <span class="az-head-icon" aria-hidden="true"><AppIconView name="caret-left" /><AppIconView name={props.icon} size={22} /></span>
      <strong>{props.name}</strong>
      <i class="az-divider" />
      <span class="az-topic">{props.topic}</span>
      <span class="az-head-tools" aria-hidden="true">
        <For each={["gear-six", "chat-circle", "push-pin", "users", "magnifying-glass"] as const}>{(name) => <span class={`az-tool is-${name}`}><AppIconView name={name} /></span>}</For>
      </span>
    </div>
  );
}

export function MessageView(props: {
  avatar: string;
  name: string;
  /** After the name, before the time: a sender's mark */
  mark?: JSX.Element;
  time: string;
  /** Goes on from the line above: no picture, no name, the bare time on hover */
  tail?: boolean;
  fresh?: boolean;
  reply?: { avatar: string; name: string; text: string };
  /** The hover row's first button */
  onReact?: () => void;
  reactLabel?: string;
  children: JSX.Element;
}): JSX.Element {
  return (
    <div class="az-message" classList={{ "is-tail": props.tail, "is-fresh": props.fresh }}>
      <Show when={props.reply}>
        {(reply) => (
          <div class="az-reply"><Avatar src={reply().avatar} size={14} /><b>{reply().name}</b><span>{reply().text}</span></div>
        )}
      </Show>
      <div class="az-message-row">
        <div class="az-message-info">
          <Show when={!props.tail} fallback={<small>{props.time.split(" ").pop()}</small>}><Avatar src={props.avatar} size={36} /></Show>
        </div>
        <div class="az-message-body">
          <Show when={!props.tail}><div class="az-message-name"><b>{props.name}</b>{props.mark}<small>{props.time}</small></div></Show>
          <div class="az-message-text">{props.children}</div>
        </div>
      </div>
      <Show when={props.onReact}>
        <div class="az-toolbar">
          <button type="button" aria-label={props.reactLabel} onClick={() => props.onReact!()}><AppIconView name="smiley" /></button>
          <span aria-hidden="true"><AppIconView name="arrow-bend-up-left" /></span>
          <span aria-hidden="true"><AppIconView name="arrow-bend-up-right" /></span>
          <span aria-hidden="true"><AppIconView name="dots-three" /></span>
        </div>
      </Show>
    </div>
  );
}

export function DateLine(props: { children: JSX.Element }): JSX.Element {
  return <div class="az-date"><time>{props.children}</time></div>;
}

export function Composer(props: { /** "Mira is typing…", above the box */ typing?: string; placeholder: string; send: string; value: string; onInput: (text: string) => void; onSend: () => void }): JSX.Element {
  const ready = () => !!props.value.trim();
  return (
    <form
      class="az-composer"
      onSubmit={(event) => {
        event.preventDefault();
        if (ready()) props.onSend();
      }}
    >
      <Show when={props.typing}><div class="az-typing"><span class="az-flock" aria-hidden="true"><i /><i /><i /></span><span>{props.typing}</span></div></Show>
      <span class="az-slot" aria-hidden="true"><AppIconView name="plus" size={22} /></span>
      <input
        type="text"
        value={props.value}
        placeholder={props.placeholder}
        aria-label={props.placeholder}
        maxlength="400"
        autocomplete="off"
        enterkeyhint="send"
        onInput={(event) => props.onInput(event.currentTarget.value)}
      />
      {/* the poll's button waits while there is text */}
      <Show when={!ready()}><span class="az-slot az-wide" aria-hidden="true"><AppIconView name="poll" size={22} /></span></Show>
      <span class="az-slot az-wide" aria-hidden="true"><AppIconView name="gif" size={22} /></span>
      <span class="az-slot az-wide" aria-hidden="true"><AppIconView name="sticker" size={22} /></span>
      <span class="az-slot" aria-hidden="true"><AppIconView name="smiley" size={22} /></span>
      <span class="az-slot" aria-hidden="true"><AppIconView name="activities" size={22} /></span>
      <span class="az-slot az-wide" aria-hidden="true"><AppIconView name="microphone" size={22} /></span>
      <button type="submit" class="az-slot az-send" classList={{ "is-ready": ready() }} aria-label={props.send} aria-disabled={!ready()}>
        <AppIconView name="paper-plane-tilt" size={22} />
      </button>
    </form>
  );
}

/* ---- an event's page ---- */
export function PageHead(props: { icon: AppIcon; back: string }): JSX.Element {
  return (
    <div class="az-head">
      <span class="az-head-icon" aria-hidden="true"><AppIconView name="caret-left" /><AppIconView name={props.icon} size={22} /></span>
      <span class="az-crumb"><AppIconView name="caret-left" size={16} />{props.back}</span>
    </div>
  );
}

/** A titled group: its boxes under a small heading */
export function Section(props: { title: string; children: JSX.Element }): JSX.Element {
  return <div class="az-section"><div class="az-section-title">{props.title}</div><div class="az-box">{props.children}</div></div>;
}

export function BoxRow(props: { icon: AppIcon; title: string; note?: string }): JSX.Element {
  return (
    <div class="az-box-row">
      <span class="az-box-icon"><AppIconView name={props.icon} /></span>
      <div><div>{props.title}</div><Show when={props.note}><small>{props.note}</small></Show></div>
    </div>
  );
}
