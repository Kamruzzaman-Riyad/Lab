import { FormEvent, useState } from 'react';
import { ArrowRight, Check, CreditCard, Trash2, X } from 'lucide-react';
import { COUPON_CODES } from '../data/seedCourses';
import { CartItem, Order, UserProfile } from '../types';
import { CourseCover } from './CourseCover';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (courseId: string) => void;
  user: UserProfile | null;
  onCompleteCheckout: (payload: {
    customerName: string;
    customerEmail: string;
    paymentMethod: 'card' | 'transfer';
    couponCode?: string;
    subtotal: number;
    discount: number;
    total: number;
  }) => Promise<Order>;
  onStartLearning: (courseId: string) => void;
  onOpenAuth: () => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onRemoveItem,
  user,
  onCompleteCheckout,
  onStartLearning,
  onOpenAuth,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState('');
  const [customerName, setCustomerName] = useState(user?.displayName || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer'>('card');
  const [cardLastFour, setCardLastFour] = useState('4242');
  const [busy, setBusy] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const couponObj = appliedCoupon
    ? COUPON_CODES.find((c) => c.code === appliedCoupon)
    : undefined;
  const discount = couponObj ? Math.round((subtotal * couponObj.percentOff) / 100) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    const match = COUPON_CODES.find((c) => c.code === code);
    if (!match) {
      setCouponMessage('Code not found. Try WELCOME10 or SAVE20.');
      setAppliedCoupon(null);
      return;
    }
    setAppliedCoupon(match.code);
    setCouponMessage(`${match.label} applied.`);
  };

  const handleOpenCheckout = () => {
    setCustomerName(user?.displayName || customerName);
    setCustomerEmail(user?.email || customerEmail);
    setStep('checkout');
  };

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setBusy(true);
    try {
      const order = await onCompleteCheckout({
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        paymentMethod,
        couponCode: appliedCoupon || undefined,
        subtotal,
        discount,
        total,
      });
      setConfirmedOrder(order);
      setAppliedCoupon(null);
      setCouponInput('');
      setCouponMessage('');
      setStep('confirmed');
    } finally {
      setBusy(false);
    }
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md h-full bg-white flex flex-col justify-between border-l border-[#E4E4E7]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E4E4E7] flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#18181B]">
              {step === 'bag'
                ? `Your Bag (${items.length})`
                : step === 'checkout'
                  ? 'Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            aria-label="Close bag"
            className="w-9 h-9 inline-flex items-center justify-center text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-display text-lg text-[#18181B]">Your bag is empty</p>
                  <p className="mt-2 text-sm text-[#52525B]">
                    Explore the catalog and add a course to begin learning.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-6 px-5 py-2.5 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                  >
                    Browse Courses
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div
                      key={item.courseId}
                      className="flex gap-4 pb-5 border-b border-[#E4E4E7]"
                    >
                      <CourseCover
                        title={item.title}
                        category={item.category}
                        imageUrl={item.imageUrl}
                        specimenCode={item.specimenCode}
                        className="w-20 h-16 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#71717A]">{item.category}</p>
                        <p className="text-sm font-semibold text-[#18181B] truncate">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#52525B]">{item.instructor}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-sm font-semibold text-[#18181B] tabular-nums">
                            ${item.price}
                          </span>
                          <button
                            onClick={() => onRemoveItem(item.courseId)}
                            className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="pt-2">
                    <label htmlFor="coupon-code" className="block text-xs font-medium text-[#52525B] mb-1.5">
                      Promo code
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="coupon-code"
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="WELCOME10"
                        className="flex-1 px-3 py-2 border border-[#E4E4E7] text-sm text-[#18181B] uppercase focus:outline-none focus:border-[#0F4C3A]"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        className="px-4 py-2 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#F4F4F5] cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {couponMessage && (
                      <p className={`mt-2 text-xs ${appliedCoupon ? 'text-[#0F4C3A]' : 'text-[#52525B]'}`}>
                        {couponMessage}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              {!user && (
                <div className="bg-[#F4F4F5] border border-[#E4E4E7] p-4 flex items-center justify-between gap-3">
                  <p className="text-xs text-[#52525B] leading-relaxed">
                    Sign in to sync this order to your Firebase account.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenAuth}
                    className="text-xs font-semibold text-[#0F4C3A] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm text-[#18181B] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div>
                <label htmlFor="checkout-email" className="block text-xs font-medium text-[#52525B] mb-1.5">
                  Receipt Email
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm text-[#18181B] focus:outline-none focus:border-[#0F4C3A]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#52525B] mb-2">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`px-3 py-2.5 border text-sm font-medium cursor-pointer flex items-center justify-center gap-2 ${
                      paymentMethod === 'card'
                        ? 'border-[#0F4C3A] bg-[#EEF5F2] text-[#0F4C3A]'
                        : 'border-[#E4E4E7] text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`px-3 py-2.5 border text-sm font-medium cursor-pointer ${
                      paymentMethod === 'transfer'
                        ? 'border-[#0F4C3A] bg-[#EEF5F2] text-[#0F4C3A]'
                        : 'border-[#E4E4E7] text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    Manual Transfer
                  </button>
                </div>
              </div>

              {paymentMethod === 'card' ? (
                <div className="space-y-3 pt-1">
                  <div>
                    <label htmlFor="card-number" className="block text-xs font-medium text-[#52525B] mb-1.5">
                      Demo Card Number (test mode)
                    </label>
                    <input
                      id="card-number"
                      type="text"
                      value={`•••• •••• •••• ${cardLastFour}`}
                      onChange={(e) => setCardLastFour(e.target.value.replace(/\D/g, '').slice(-4) || '4242')}
                      className="w-full px-3.5 py-2.5 border border-[#E4E4E7] text-sm font-mono text-[#18181B] focus:outline-none focus:border-[#0F4C3A]"
                    />
                  </div>
                  <p className="text-xs text-[#71717A] leading-relaxed">
                    Simulated card checkout for previewing orders and unlocking course access. Connect Stripe or SSLCommerz before accepting real payments.
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[#52525B] bg-[#F4F4F5] p-3.5 leading-relaxed">
                  Manual bank or mobile wallet orders record your receipt immediately and unlock preview access while you verify payment in the Manage dashboard.
                </p>
              )}

              <div className="pt-4 border-t border-[#E4E4E7] space-y-2 text-sm">
                {items.map((item) => (
                  <div key={item.courseId} className="flex justify-between text-[#52525B]">
                    <span className="truncate pr-3">{item.title}</span>
                    <span className="tabular-nums shrink-0">${item.price}</span>
                  </div>
                ))}
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="py-6">
              <div className="w-11 h-11 bg-[#EEF5F2] text-[#0F4C3A] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[#18181B]">
                Thank you, {confirmedOrder.customerName.split(' ')[0]}
              </h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Order <span className="font-mono text-[#18181B]">{confirmedOrder.orderNumber}</span> is confirmed and your courses are ready in My Learning.
              </p>

              <div className="mt-6 border-t border-b border-[#E4E4E7] py-4 space-y-3">
                {confirmedOrder.items.map((item) => (
                  <div key={item.courseId} className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#18181B] truncate">{item.title}</p>
                      <p className="text-xs text-[#71717A]">{item.instructor}</p>
                    </div>
                    <button
                      onClick={() => {
                        handleClose();
                        onStartLearning(item.courseId);
                      }}
                      className="text-xs font-semibold text-[#0F4C3A] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Start Course
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between text-sm font-semibold text-[#18181B]">
                <span>Total paid</span>
                <span className="tabular-nums">${confirmedOrder.total}</span>
              </div>

              <p className="mt-3 text-xs text-[#71717A]">
                Receipt prepared for {confirmedOrder.customerEmail}
              </p>
            </div>
          )}
        </div>

        <div className="px-6 py-5 border-t border-[#E4E4E7] bg-[#FAFAFA]">
          {step === 'bag' && items.length > 0 && (
            <div className="space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#52525B]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#0F4C3A]">
                    <span>Discount ({appliedCoupon})</span>
                    <span className="tabular-nums">−${discount}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#E4E4E7] flex justify-between font-semibold text-[#18181B]">
                  <span>Total</span>
                  <span className="tabular-nums">${total}</span>
                </div>
              </div>
              <button
                onClick={handleOpenCheckout}
                className="w-full py-3 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 'checkout' && (
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-semibold text-[#18181B]">
                <span>Total due</span>
                <span className="tabular-nums">${total}</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3 border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-white cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={busy}
                  className="flex-1 py-3 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer disabled:opacity-60"
                >
                  {busy ? 'Completing Order...' : `Complete Order ($${total})`}
                </button>
              </div>
            </div>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <button
              onClick={() => {
                const firstCourse = confirmedOrder.items[0]?.courseId;
                handleClose();
                if (firstCourse) onStartLearning(firstCourse);
              }}
              className="w-full py-3 bg-[#0F4C3A] text-white text-sm font-medium hover:bg-[#0A3629] cursor-pointer"
            >
              Go to My Learning
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
