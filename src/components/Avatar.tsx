// Initials avatar in brand colours: a stand-in until real client photos are added.
const palettes = [
  'from-brand-blue to-[#6a2bb8]',
  'from-brand-red to-[#f08a24]',
  'from-[#0e9f8f] to-brand-blue',
  'from-[#6a2bb8] to-brand-red',
  'from-brand-blue-deep to-[#0e9f8f]',
  'from-[#f08a24] to-brand-red-deep',
];

export function Avatar({ name, index = 0, className = 'size-12 text-sm' }: { name: string; index?: number; className?: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-semibold tracking-wide text-white ring-2 ring-surface ${palettes[index % palettes.length]} ${className}`}
    >
      {initials}
    </span>
  );
}
