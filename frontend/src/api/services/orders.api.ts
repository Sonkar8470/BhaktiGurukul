import { coreRequest } from "../request";
import type { OrderDto, OrderReceiptDto, OrderStatusApi, Paginated } from "../types/models";

export const ordersPublicApi = {
  create: (body: {
    items: { product_id: string; quantity: number }[];
    /** The server refuses the order when this is not the real total. */
    expected_total_inr: number;
    name: string;
    email: string;
    phone: string;
    address: string;
  }) => coreRequest<OrderReceiptDto>({ method: "POST", url: "/orders", data: body }),
};

export const ordersAdminApi = {
  list: (params?: { page?: number; limit?: number; status?: OrderStatusApi }) =>
    coreRequest<Paginated<OrderDto>>({ method: "GET", url: "/admin/orders", params }),

  patch: (id: string, body: { status?: OrderStatusApi; admin_notes?: string | null }) =>
    coreRequest<OrderDto>({ method: "PATCH", url: `/admin/orders/${id}`, data: body }),
};
