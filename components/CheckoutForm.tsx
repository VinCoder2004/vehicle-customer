"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { checkoutAction, type CheckoutState } from "@/app/checkout/actions";
import { PAY_METHODS } from "@/lib/checkout-config";

function PayButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="button button-primary button-full" disabled={pending}>
      {pending ? "Processing payment…" : label}
    </button>
  );
}

export default function CheckoutForm({ unitId, priceLabel }: { unitId: string; priceLabel: string }) {
  const [state, action] = useActionState<CheckoutState, FormData>(checkoutAction, {});
  const v = state.values;

  return (
    <form action={action} className="checkout-form" noValidate={false}>
      <input type="hidden" name="unit_id" value={unitId} />
      <div className="hp" aria-hidden="true">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="form-grid">
        <label className="form-field">Full name
          <input name="name" defaultValue={v?.name} required minLength={2} maxLength={80} autoComplete="name" />
        </label>
        <label className="form-field">Mobile number
          <input name="phone" defaultValue={v?.phone} required inputMode="tel" placeholder="09XX XXX XXXX" maxLength={20} autoComplete="tel" />
        </label>
        <label className="form-field">Email
          <input name="email" type="email" defaultValue={v?.email} required maxLength={120} autoComplete="email" />
        </label>
        <label className="form-field">City
          <input name="city" defaultValue={v?.city} required minLength={2} maxLength={80} autoComplete="address-level2" />
        </label>
      </div>

      <fieldset className="pay-options">
        <legend>Payment method</legend>
        {PAY_METHODS.map((m, i) => (
          <label key={m} className="pay-option">
            <input type="radio" name="method" value={m} defaultChecked={(v?.method ?? PAY_METHODS[0]) === m || (!v && i === 0)} />
            <span>{m}</span>
          </label>
        ))}
        <p className="muted small">No card or account details are collected on this page.</p>
      </fieldset>

      <label className="terms">
        <input type="checkbox" name="terms_ok" required />
        <span>I agree to the purchase terms and confirm my details are correct.</span>
      </label>

      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <PayButton label={`Pay ${priceLabel}`} />
    </form>
  );
}
