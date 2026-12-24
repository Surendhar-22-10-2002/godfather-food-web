const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export const isOrderingConfigured = Boolean(API_BASE_URL);

export class PaymentUnavailableError extends Error {
  constructor(message) {
    super(message);
    this.name = 'PaymentUnavailableError';
  }
}

export const paymentMethods = [
  {
    id: 'card',
    label: 'Card online',
    description: 'Pay securely through our payment provider. You will be redirected to complete payment.',
  },
  {
    id: 'cash',
    label: 'Cash',
    description: 'Pay with cash on delivery or when you collect. Your order is only confirmed once our team accepts it.',
  },
];

export function getPaymentUnavailableMessage() {
  return `Online ordering is not connected yet. No payment has been taken and no order has been placed. Please call us on 01377 272 632 to order.`;
}

function describeApiError(error) {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === 'ECONNABORTED') {
    return 'The ordering service took too long to respond. Your order has not been confirmed — please call us on 01377 272 632.';
  }
  if (error?.request) {
    return 'We could not reach the ordering service. Your order has not been confirmed — please call us on 01377 272 632.';
  }
  return 'Something went wrong while sending your order. Your order has not been confirmed — please call us on 01377 272 632.';
}

/**
 * Sends the order to the restaurant backend.
 *
 * The backend (not this frontend) must:
 *  - hold all payment provider secret keys,
 *  - validate menu prices and totals server-side,
 *  - create the order and payment session,
 *  - return a confirmed/accepted status for cash orders,
 *  - return a hosted `checkoutUrl` for card payments.
 *
 * This function never fabricates a confirmation. If no backend is configured,
 * or the response is not a confirmed order / hosted payment redirect, it throws.
 */
export async function submitOrder(orderPayload) {
  if (!API_BASE_URL) {
    throw new PaymentUnavailableError(getPaymentUnavailableMessage());
  }

  // Axios is loaded on demand so the store and the initial page bundle never
  // ship the HTTP client unless an order is actually being submitted.
  let axios;
  try {
    ({ default: axios } = await import('axios'));
  } catch {
    throw new PaymentUnavailableError(getPaymentUnavailableMessage());
  }

  let response;
  try {
    response = await axios.post(`${API_BASE_URL}/orders`, orderPayload, {
      timeout: 20000,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    throw new Error(describeApiError(error), { cause: error });
  }

  const data = response?.data;
  if (!data || typeof data !== 'object') {
    throw new Error('The ordering service returned an unexpected response. Your order has not been confirmed.');
  }

  if (orderPayload.paymentMethod === 'card') {
    if (data.checkoutUrl) {
      return { redirecting: true, orderId: data.orderId ?? null, checkoutUrl: data.checkoutUrl };
    }
    throw new Error(
      data.message ||
        'Card payment could not be started. No payment has been taken and your order has not been confirmed. Please call us on 01377 272 632.',
    );
  }

  const acceptedStatuses = ['confirmed', 'accepted'];
  if (!data.orderId || !acceptedStatuses.includes(String(data.status || '').toLowerCase())) {
    throw new Error(
      data.message ||
        'Your order was not confirmed by the restaurant. No order has been placed — please call us on 01377 272 632.',
    );
  }

  return data;
}
