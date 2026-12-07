type Props = { eyebrow: string; title: string; description: string };

export function PageIntro({ eyebrow, title, description }: Props) {
  return <div className="page-intro"><div className="page-eyebrow"><span />{eyebrow}<span /></div><h1>{title}</h1><p>{description}</p></div>;
}
