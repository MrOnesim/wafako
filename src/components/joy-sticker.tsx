type JoyStickerProps = {
  className?: string;
};

export function JoySticker({ className = "" }: JoyStickerProps) {
  return (
    <span className={`joy-sticker ${className}`} aria-hidden="true">
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 4L46 11L55 7L58 17L68 17L66 27L75 32L69 40L75 48L66 53L68 63L58 63L55 73L46 69L40 76L34 69L25 73L22 63L12 63L14 53L5 48L11 40L5 32L14 27L12 17L22 17L25 7L34 11L40 4Z" fill="#F4C883" stroke="#DFA04B" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="40" cy="40" r="27" fill="#DFA04B" />
        <path d="M26 31C28 27 32 27 34 31M46 31C48 27 52 27 54 31" stroke="#0E0A07" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M25 43C28 52 34 57 40 57C46 57 52 52 55 43C45 47 35 47 25 43Z" fill="#0E0A07" />
        <path d="M33 54C37 51 43 51 47 54C45 56 42 57 40 57C37 57 35 56 33 54Z" fill="#F3DCB8" />
        <path d="M21 38H17M59 38H63" stroke="#C77B27" strokeWidth="3" strokeLinecap="round" />
        <path d="M67 5V13M63 9H71" stroke="#F3DCB8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}
