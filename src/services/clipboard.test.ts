import { afterEach, describe, expect, it, vi } from 'vitest';
import { copyText } from '@/services/clipboard';

function stubClipboard(writeText: (text: string) => Promise<void>) {
  vi.stubGlobal('navigator', { clipboard: { writeText } });
}

describe('copyText', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('writes the text and reports success', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    stubClipboard(writeText);

    await expect(copyText('hola@correo.com')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('hola@correo.com');
  });

  it('reports failure when the clipboard rejects', async () => {
    stubClipboard(() => Promise.reject(new Error('denied')));

    await expect(copyText('hola@correo.com')).resolves.toBe(false);
  });
});
