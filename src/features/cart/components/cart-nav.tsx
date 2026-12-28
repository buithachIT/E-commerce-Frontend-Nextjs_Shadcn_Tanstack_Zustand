import { CartLink } from "@/features/cart/components/cart-link";
import { getSession } from "@/lib/session";

export async function CartNav() {
  const session = await getSession();
  return <CartLink isSignedIn={session !== null} />;
}
