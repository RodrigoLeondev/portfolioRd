import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { copyText } from '@/services/clipboard';

vi.mock('@/services/clipboard', () => ({ copyText: vi.fn() }));

const copyTextMock = vi.mocked(copyText);

function setup() {
  const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
  render(<CopyEmailButton email="hola@correo.com" />);
  return user;
}

describe('CopyEmailButton', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
  });

  afterEach(() => {
    vi.useRealTimers();
    copyTextMock.mockReset();
  });

  it('copies the email and announces it', async () => {
    copyTextMock.mockResolvedValue(true);
    const user = setup();

    await user.click(screen.getByRole('button', { name: 'Copiar correo' }));

    expect(copyTextMock).toHaveBeenCalledWith('hola@correo.com');
    expect(await screen.findByRole('button', { name: 'Copiado' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Correo copiado al portapapeles');
  });

  it('goes back to the initial label after two seconds', async () => {
    copyTextMock.mockResolvedValue(true);
    const user = setup();

    await user.click(screen.getByRole('button', { name: 'Copiar correo' }));
    await screen.findByRole('button', { name: 'Copiado' });
    act(() => vi.advanceTimersByTime(2000));

    expect(screen.getByRole('button', { name: 'Copiar correo' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('keeps the initial label when the copy fails', async () => {
    copyTextMock.mockResolvedValue(false);
    const user = setup();

    await user.click(screen.getByRole('button', { name: 'Copiar correo' }));

    expect(screen.getByRole('button', { name: 'Copiar correo' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
