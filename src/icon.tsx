import { brandIcons, type BrandIcon } from "./brand-icons";
import { hugeicons as paths } from "./hugeicons";
export function Icon(props: { name: string; class?: string }) {
  return (
    <svg
      class={props.class}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      innerHTML={paths[props.name] || paths.hash}
    />
  );
}
/** A system's own mark (Windows, macOS, Linux, Android), filled, beside its name */
export function Brand(props: { name: BrandIcon; class?: string }) {
  return (
    <svg class={props.class} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={brandIcons[props.name]} />
    </svg>
  );
}
