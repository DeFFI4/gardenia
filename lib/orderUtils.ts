export function getPickupCode(orderId: string) {
  let hash = 0;

  for (let i = 0; i < orderId.length; i += 1) {
    hash = (hash * 31 + orderId.charCodeAt(i)) >>> 0;
  }

  return String((hash % 9000) + 1000);
}

export const orderStatusLabels: Record<string, string> = {
  PENDING: 'Новый',
  PAID: 'Оплачен',
  PROCESSING: 'В обработке',
  SHIPPED: 'Готов к выдаче',
  DELIVERED: 'Выдан',
  CANCELLED: 'Отменён',
};
