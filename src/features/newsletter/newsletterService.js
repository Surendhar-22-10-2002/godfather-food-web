const NEWSLETTER_ENDPOINT = (import.meta.env.VITE_NEWSLETTER_ENDPOINT || '').trim();

export const isNewsletterConfigured = Boolean(NEWSLETTER_ENDPOINT);

export async function subscribeToNewsletter(email) {
  if (!NEWSLETTER_ENDPOINT) {
    throw new Error(
      'Newsletter sign-up is not connected yet. No email has been stored — please call us on 01377 272 632 for offers.',
    );
  }
  try {
    // Loaded only when the visitor actually submits the newsletter form.
    const { default: axios } = await import('axios');
    await axios.post(NEWSLETTER_ENDPOINT, { email }, { timeout: 15000, headers: { 'Content-Type': 'application/json' } });
    return { ok: true };
  } catch (error) {
    if (error?.response?.data?.message) throw new Error(error.response.data.message, { cause: error });
    throw new Error('We could not complete your sign-up. Please try again later.', { cause: error });
  }
}
