type Props = {
  overline: string;
  title: string;
  subtitle: string;
  dark?: boolean;
  align?: "center" | "start";
  /** Width of the title block, as in the design. */
  width?: number;
  subtitleWidth?: number;
};

export function SectionHeader({ overline, title, subtitle, dark, align = "center", width = 720, subtitleWidth }: Props) {
  return (
    <header className={`section-header section-header--${align}${dark ? " section-header--dark" : ""}`}>
      <p className="t-overline section-header__overline">{overline}</p>
      <h2 className="t-h2 section-header__title" style={{ maxWidth: width }}>
        {title}
      </h2>
      <p className="t-body-lg section-header__subtitle" style={{ maxWidth: subtitleWidth ?? width - 40 }}>
        {subtitle}
      </p>
    </header>
  );
}
