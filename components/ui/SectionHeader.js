/** Italic serif section heading with an optional right-aligned action. */
export default function SectionHeader({ id, title, action }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
      <h2 id={id} className="font-serif text-[2rem] italic leading-none tracking-[-0.01em] text-ink sm:text-[2.375rem]">
        {title}
      </h2>
      {action}
    </div>
  );
}
