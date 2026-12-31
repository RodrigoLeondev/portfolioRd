import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { copyText } from '@/services/clipboard';

const RESET_DELAY_MS = 2000;

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), RESET_DELAY_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    setCopied(await copyText(email));
  }

  const Icon = copied ? Check : Copy;

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={buttonStyles(
          'ghost',
          'md',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
        {copied ? 'Copiado' : 'Copiar correo'}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Correo copiado al portapapeles' : ''}
      </span>
    </>
  );
}
