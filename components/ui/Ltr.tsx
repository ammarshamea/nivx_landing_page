/** Figures, prices and symbols keep their left-to-right order inside Arabic text. */
export default function Ltr({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <bdi dir="ltr" className={`num ${className}`}>
      {children}
    </bdi>
  );
}
