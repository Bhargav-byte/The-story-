/**
 * Story Configuration
 *
 * All data stays strictly in the frontend — no backend, no analytics, no tracking.
 */

export const STORY_PIN = '1107';

/**
 * Configure Bhargav's WhatsApp phone number in international format WITHOUT '+' or spaces
 * (for example: '919876543210').
 *
 * Leave empty ('') until ready; when empty, the invitation button opens WhatsApp
 * with the pre-filled message ready to send without inventing a placeholder number.
 */
export const WHATSAPP_PHONE_NUMBER = '';

export const WHATSAPP_PREFILL_MESSAGE =
  "Hi Bhargav, I just finished reading your story. Let's have that coffee.";

export function getWhatsAppInvitationUrl(): string {
  const cleanDigits = WHATSAPP_PHONE_NUMBER.replace(/\D/g, '');
  const encodedText = encodeURIComponent(WHATSAPP_PREFILL_MESSAGE);
  if (cleanDigits.length > 0) {
    return `https://wa.me/${cleanDigits}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}
