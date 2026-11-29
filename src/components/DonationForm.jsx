import { useState } from 'react';
import { CATEGORIES } from '../lib/storage.js';
import { isExpired } from '../lib/utils.js';

const empty = {
  foodName: '', description: '', quantity: '', category: 'Preduce',
  location: '', address: '', expiry: '',
};

export default function DonationForm({ initial, onSubmit, onCancel, submitLabel = 'Save' }) {
  const [form, setForm] = useState(() => initial
    ? { ...initial, quantity: String(initial.quantity) }
    : { ...empty, category: 'Produce' });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm({ ...form, [k]: v });

  const validate = () => {
    const e = {};
    if (!form.foodName.trim()) e.foodName = 'Food name is required';
    else if (form.foodName.trim().length < 2) e.foodName = 'Name is too short';
    if (!form.description.trim()) e.description = 'Add a short description';
    if (!form.quantity) e.quantity = 'Quantity is required';
    else if (Number(form.quantity) <= 0 || !Number.isInteger(Number(form.quantity))) e.quantity = 'Enter a whole number greater than 0';
    if (!form.category) e.category = 'Pick a category';
    if (!form.location.trim()) e.location = 'Pickup area is required';
    if (!form.expiry) e.expiry = 'Expiry date is required';
    else if (isExpired(form.expiry)) e.expiry = 'Expiry date cannot be in the past';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      foodName: form.foodName.trim(),
      description: form.description.trim(),
      quantity: parseInt(form.quantity, 10),
      location: form.location.trim(),
      address: form.address.trim(),
    });
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <form onSubmit={submit} noValidate>
      <div className="field">
        <label>Food name <span className="req">*</span></label>
        <input className="input" value={form.foodName} onChange={(e) => set('foodName', e.target.value)}
          placeholder="e.g. Vegetable curry trays" />
        {errors.foodName && <div className="field-error">{errors.foodName}</div>}
      </div>

      <div className="field">
        <label>Description <span className="req">*</span></label>
        <textarea className="textarea" value={form.description} onChange={(e) => set('description', e.target.value)}
          placeholder="What is it? How is it packaged? Any allergens?" />
        {errors.description && <div className="field-error">{errors.description}</div>}
      </div>

      <div className="field-row">
        <div className="field">
          <label>Quantity (portions) <span className="req">*</span></label>
          <input className="input" type="number" min="1" step="1" value={form.quantity}
            onChange={(e) => set('quantity', e.target.value)} placeholder="e.g. 25" />
          {errors.quantity && <div className="field-error">{errors.quantity}</div>}
        </div>
        <div className="field">
          <label>Category <span className="req">*</span></label>
          <select className="select" value={form.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <div className="field-error">{errors.category}</div>}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label>Pickup area <span className="req">*</span></label>
          <input className="input" value={form.location} onChange={(e) => set('location', e.target.value)}
            placeholder="e.g. Downtown" />
          {errors.location && <div className="field-error">{errors.location}</div>}
        </div>
        <div className="field">
          <label>Pickup address</label>
          <input className="input" value={form.address} onChange={(e) => set('address', e.target.value)}
            placeholder="Street address (optional)" />
        </div>
      </div>

      <div className="field">
        <label>Expiry date <span className="req">*</span></label>
        <input className="input" type="date" min={today} value={form.expiry}
          onChange={(e) => set('expiry', e.target.value)} />
        {errors.expiry && <div className="field-error">{errors.expiry}</div>}
      </div>

      <div className="field">
        <label>Image URL <span className="small muted">(optional)</span></label>
        <input className="input" value={form.image || ''} onChange={(e) => set('image', e.target.value)}
          placeholder="https://… (leave blank to use a category icon)" />
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary">{submitLabel}</button>
      </div>
    </form>
  );
}
