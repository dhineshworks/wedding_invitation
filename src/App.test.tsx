import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { WEDDING_INFO } from './data/wedding';

describe('Wedding Invitation App', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-06T12:00:00+05:30'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders all six wedding scenes and exact wedding details', () => {
    render(<App />);

    expect(screen.getByText(WEDDING_INFO.bride)).toBeInTheDocument();
    expect(screen.getByText(WEDDING_INFO.groom)).toBeInTheDocument();
    expect(screen.getByText(WEDDING_INFO.scrollPrompt)).toBeInTheDocument();
    expect(screen.getAllByText(WEDDING_INFO.welcomeBody)).toHaveLength(2);
    expect(screen.getByText(WEDDING_INFO.dayNumber)).toBeInTheDocument();
    expect(screen.getByText(WEDDING_INFO.monthYear)).toBeInTheDocument();
    expect(screen.getAllByText(WEDDING_INFO.timeRange)).toHaveLength(2);
    expect(screen.getByText(WEDDING_INFO.venueHeading)).toBeInTheDocument();
    expect(screen.getByText(WEDDING_INFO.venueLocation)).toBeInTheDocument();
    expect(screen.getByText(WEDDING_INFO.welcomeHeading)).toBeInTheDocument();
    expect(screen.getByText(WEDDING_INFO.welcomeClose)).toBeInTheDocument();
    expect(screen.getByText(WEDDING_INFO.balaWelcome)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /background wedding music/i })).toBeInTheDocument();

    const waLink = screen.getByRole('link', { name: /MESSAGE ON WHATSAPP/i });
    expect(waLink).toHaveAttribute('href', WEDDING_INFO.whatsappUrl);
    expect(waLink).toHaveAttribute('target', '_blank');
    expect(waLink).toHaveAttribute('rel', 'noopener noreferrer');

    const mapsLink = screen.getByRole('link', { name: /OPEN EXACT LOCATION/i });
    expect(mapsLink).toHaveAttribute('href', WEDDING_INFO.mapsUrl);
    expect(mapsLink).toHaveAttribute('target', '_blank');
    expect(mapsLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('displays TODAY IS THE SPECIAL DAY! when countdown reaches zero', () => {
    vi.setSystemTime(new Date('2026-12-13T09:00:00+05:30'));
    render(<App />);
    expect(screen.getByText(WEDDING_INFO.countdownCompleteText)).toBeInTheDocument();
  });
});
