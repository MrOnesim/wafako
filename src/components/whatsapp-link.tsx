import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/brand-icon";

type WhatsAppLinkProps = {
  message: string;
  label: string;
  className?: string;
};

export function WhatsAppLink({ message, label, className = "btn btn-gold" }: WhatsAppLinkProps) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <WhatsAppIcon size={17} />
      {label}
    </a>
  );
}
