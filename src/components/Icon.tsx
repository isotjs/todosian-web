import { ICON_CODEPOINTS } from "../content/icons";

type IconProps = {
  name: string;
};

export default function Icon({ name }: IconProps) {
  const codepoint = ICON_CODEPOINTS[name];
  if (codepoint === undefined) return null;

  return (
    <span className="material-symbols-rounded" aria-hidden="true">
      {String.fromCodePoint(codepoint)}
    </span>
  );
}
