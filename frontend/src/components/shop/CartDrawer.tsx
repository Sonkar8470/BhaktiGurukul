import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ordersPublicApi } from "@/api/index";
import type { ApiError } from "@/api/index";
import ProductImage from "@/components/shop/ProductImage";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { MAX_QUANTITY, useCart } from "@/hooks/useCart";
import { toast } from "@/hooks/use-toast";
import { formatInr } from "@/lib/formatInr";

const quantityButton =
  "flex h-9 w-9 items-center justify-center rounded-[5px] border border-saffron text-primary hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40";
const mainButton =
  "flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 font-body font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

const emptyForm = { name: "", email: "", phone: "", address: "" };

const CartDrawer = () => {
  const { lines, total, isOpen, setIsOpen, setQuantity, clear } = useCart();
  const qc = useQueryClient();
  const [orderNumber, setOrderNumber] = useState<number | null>(null);
  const [step, setStep] = useState<"cart" | "details" | "sent">("cart");
  const [form, setForm] = useState(emptyForm);
  const [sending, setSending] = useState(false);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) setStep("cart");
  };

  const updateField = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // There is no online payment yet. The order arrives on the admin Orders page.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const order = await ordersPublicApi.create({
        items: lines.map(({ product, quantity }) => ({ product_id: product.id, quantity })),
        expected_total_inr: total,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      });
      setOrderNumber(order.order_number);
      clear();
      setForm(emptyForm);
      setStep("sent");
    } catch (error) {
      const { status, message } = error as ApiError;
      const cartIsOutdated = status === 409;
      if (cartIsOutdated) {
        // Load the new prices, and let the visitor see them before ordering again.
        await qc.invalidateQueries({ queryKey: ["products"] });
        setStep("cart");
      }
      toast({
        title: "Order not sent",
        description: cartIsOutdated ? message : "Your cart is saved. Please try again shortly.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  const view = step === "sent" ? "sent" : lines.length === 0 ? "empty" : step;
  const totalRow = (
    <p className="flex justify-between font-body text-lg font-medium text-foreground">
      <span>Total</span> <span>{formatInr(String(total))}</span>
    </p>
  );

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent className="flex w-full flex-col overflow-y-auto border-l-4 border-saffron p-5 sm:max-w-md">
        <SheetHeader className="text-left">
          <SheetTitle className="font-heading text-xl font-medium text-gold">
            {view === "details" ? "Your Details" : view === "sent" ? "Order Request Sent" : "Your Cart"}
          </SheetTitle>
          <SheetDescription className="font-body">
            {view === "details"
              ? "No payment is taken now. We will contact you to confirm payment and delivery."
              : view === "sent"
                ? `Thank you! Your order number is ${orderNumber}. We will contact you soon to confirm payment and delivery.`
                : view === "empty"
                  ? "Your cart is empty."
                  : "Check your items before you place the order."}
          </SheetDescription>
        </SheetHeader>

        {(view === "empty" || view === "sent") && (
          <Link to="/shop" onClick={() => handleOpenChange(false)} className={mainButton}>
            {view === "sent" ? "Continue Shopping" : "Browse the Shop"}
          </Link>
        )}

        {view === "cart" && (
          <>
            <ul className="flex-1 divide-y divide-border">
              {lines.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3 py-4">
                  <ProductImage src={product.image} className="h-20 w-20 shrink-0 rounded-[10px]" />
                  <div className="min-w-0 flex-1 font-body">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-heading text-[15px] font-medium leading-snug">{product.title}</h3>
                      <span className="shrink-0 text-[15px] font-semibold">
                        {formatInr(String(product.price * quantity))}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1">
                      <button
                        type="button"
                        className={quantityButton}
                        disabled={quantity <= 1}
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        aria-label={`One less ${product.title}`}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-9 text-center tabular-nums" aria-live="polite">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        className={quantityButton}
                        disabled={quantity >= MAX_QUANTITY}
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        aria-label={`One more ${product.title}`}
                      >
                        <Plus size={16} />
                      </button>
                      <button
                        type="button"
                        className="ml-auto flex h-9 w-9 items-center justify-center rounded-[5px] text-muted-foreground hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        onClick={() => setQuantity(product.id, 0)}
                        aria-label={`Remove ${product.title}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-4 border-t border-border pt-4">
              {totalRow}
              <button type="button" onClick={() => setStep("details")} className={mainButton}>
                Continue to Order
              </button>
            </div>
          </>
        )}

        {view === "details" && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="order-name">Full Name</Label>
              <Input id="order-name" name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={updateField} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="order-email">Email</Label>
              <Input id="order-email" name="email" type="email" autoComplete="email" required maxLength={255} value={form.email} onChange={updateField} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="order-phone">Phone</Label>
              <Input
                id="order-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                pattern="\+?[0-9 ]{7,19}"
                title="7 to 19 digits, for example +91 98765 43210"
                value={form.phone}
                onChange={updateField}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="order-address">Delivery Address</Label>
              <Textarea id="order-address" name="address" autoComplete="street-address" required maxLength={400} rows={3} value={form.address} onChange={updateField} />
            </div>
            {totalRow}
            <button type="submit" disabled={sending} className={mainButton}>
              {sending ? "Sending…" : "Send Order Request"}
            </button>
            <button
              type="button"
              onClick={() => setStep("cart")}
              className="min-h-11 w-full font-body text-[15px] text-primary hover:underline"
            >
              Back to Cart
            </button>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
