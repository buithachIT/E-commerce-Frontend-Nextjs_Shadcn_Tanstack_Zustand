import { getCart } from "@/features/cart/api/get-cart";
import { toErrorResponse } from "@/lib/to-error-response";

export async function GET() {
  try {
    return Response.json(await getCart());
  } catch (error) {
    return toErrorResponse(error);
  }
}
