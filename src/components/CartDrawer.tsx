import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageSquare, CheckCircle } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerAddress) {
      alert('Mohon isi nama, nomor WhatsApp, dan alamat pengiriman.');
      return;
    }

    // Format WhatsApp message
    const orderNum = 'BM-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(orderNum);

    let itemsText = '';
    cart.forEach((item, index) => {
      itemsText += `${index + 1}. ${item.product.name} x${item.quantity} (${formatPrice(item.product.price * item.quantity)})\n`;
    });

    const waText = `*PESANAN BARU - BAKSO MALANG CAK MIN*\n` +
      `----------------------------------------\n` +
      `*ID Pesanan:* #${orderNum}\n` +
      `*Nama:* ${customerName}\n` +
      `*No. WA:* ${customerPhone}\n` +
      `*Alamat:* ${customerAddress}\n` +
      (customerNotes ? `*Catatan:* ${customerNotes}\n` : '') +
      `----------------------------------------\n` +
      `*Daftar Pesanan:*\n${itemsText}` +
      `----------------------------------------\n` +
      `*Total Bayar:* ${formatPrice(totalPrice)}\n` +
      `----------------------------------------\n\n` +
      `Mohon konfirmasi pesanan saya. Terima kasih!`;

    const encodedText = encodeURIComponent(waText);
    const waUrl = `https://wa.me/6281234567890?text=${encodedText}`;

    // Open WhatsApp in a new window/tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    setCheckoutStep('success');
  };

  const handleDone = () => {
    onClearCart();
    setCheckoutStep('cart');
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCustomerNotes('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" id="cart-drawer-container">
      {/* Dark overlay backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={checkoutStep === 'success' ? handleDone : onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-brand-background dark:bg-zinc-900 border-l border-rose-950/10 dark:border-zinc-800 shadow-2xl flex flex-col h-full animate-fade-in">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-rose-950/5 dark:border-zinc-800 flex justify-between items-center bg-brand-surface dark:bg-zinc-950/40">
            <h2 className="font-serif text-xl font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
              <ShoppingBag size={20} className="text-brand-primary dark:text-rose-400" />
              {checkoutStep === 'cart' && `Keranjang Belanja (${totalItems})`}
              {checkoutStep === 'details' && 'Alamat Pengiriman'}
              {checkoutStep === 'success' && 'Pesanan Berhasil'}
            </h2>
            <button 
              onClick={checkoutStep === 'success' ? handleDone : onClose}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 transition-colors"
              id="btn-close-cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Core Body */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
            
            {/* Step 1: Cart listing */}
            {checkoutStep === 'cart' && (
              <>
                {cart.length > 0 ? (
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div 
                        key={item.product.id}
                        className="flex gap-4 p-4 bg-white dark:bg-zinc-950 rounded-2xl border border-rose-950/5 dark:border-zinc-850 shadow-sm hover:shadow-md transition-shadow"
                        id={`cart-item-${item.product.id}`}
                      >
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-zinc-100 dark:border-zinc-850">
                          <img 
                            className="w-full h-full object-cover" 
                            src={item.product.image} 
                            alt={item.product.name}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        
                        <div className="flex-grow flex flex-col justify-between">
                          <div>
                            <h4 className="font-serif text-sm font-bold text-zinc-900 dark:text-zinc-50">
                              {item.product.name}
                            </h4>
                            <p className="text-brand-primary dark:text-rose-400 font-sans text-xs font-semibold mt-0.5">
                              {formatPrice(item.product.price)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity buttons */}
                            <div className="flex items-center gap-2.5 border border-zinc-200 dark:border-zinc-800 rounded-lg p-1 bg-zinc-50 dark:bg-zinc-900">
                              <button 
                                onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                                className="p-1 rounded text-zinc-500 hover:text-brand-primary transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                id={`btn-cart-minus-${item.product.id}`}
                              >
                                <Minus size={12} />
                              </button>
                              <span className="font-sans text-xs font-bold w-4 text-center dark:text-zinc-100">
                                {item.quantity}
                              </span>
                              <button 
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="p-1 rounded text-zinc-500 hover:text-brand-primary transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                id={`btn-cart-plus-${item.product.id}`}
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            {/* Remove button */}
                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-zinc-400 hover:text-brand-primary dark:hover:text-rose-400 transition-colors p-1"
                              id={`btn-cart-remove-${item.product.id}`}
                              title="Hapus item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 flex flex-col items-center justify-center">
                    <ShoppingBag size={48} className="text-zinc-300 dark:text-zinc-700 mb-4 animate-bounce" />
                    <p className="font-serif text-base font-bold text-zinc-800 dark:text-zinc-200">Keranjang masih kosong</p>
                    <p className="font-sans text-xs text-brand-secondary/80 dark:text-zinc-400 mt-1 max-w-[200px] mx-auto">
                      Silakan pilih bakso atau minuman favorit Anda dari menu.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 px-6 py-2 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-full font-sans text-xs font-bold transition-all"
                    >
                      Pilih Menu
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Shipping details form */}
            {checkoutStep === 'details' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    Nama Penerima *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Andini Putri"
                    className="w-full px-4 py-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50 transition-all"
                    id="input-cart-name"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    No. WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Contoh: 08123456789"
                    className="w-full px-4 py-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50 transition-all"
                    id="input-cart-phone"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    Alamat Lengkap Pengiriman *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Tuliskan jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota..."
                    className="w-full px-4 py-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50 transition-all"
                    id="input-cart-address"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold text-brand-secondary dark:text-zinc-300 uppercase tracking-wider mb-2">
                    Catatan Pesanan (Opsional)
                  </label>
                  <input
                    type="text"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Contoh: Kuah dipisah, sambal diperbanyak"
                    className="w-full px-4 py-3 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950 text-sm outline-none focus:ring-2 focus:ring-brand-primary text-zinc-900 dark:text-zinc-50 transition-all"
                    id="input-cart-notes"
                  />
                </div>

                <div className="p-4 bg-brand-primary/5 dark:bg-rose-500/5 rounded-2xl border border-brand-primary/10 dark:border-rose-500/10 flex gap-3">
                  <MessageSquare className="text-emerald-500 shrink-0 mt-0.5" size={18} />
                  <p className="text-[11px] font-sans text-brand-secondary dark:text-zinc-300 leading-relaxed">
                    Setelah menekan tombol kirim, pesanan akan secara otomatis diformat dan Anda akan diarahkan ke WhatsApp untuk penyelesaian dan konfirmasi pembayaran dengan admin kami.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="flex-1 py-3.5 border border-zinc-200 dark:border-zinc-800 rounded-xl font-sans text-xs font-bold uppercase hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3.5 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-sans text-xs font-bold uppercase transition-colors shadow-md shadow-brand-primary/20"
                    id="btn-cart-submit"
                  >
                    Kirim Pesanan
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Success state */}
            {checkoutStep === 'success' && (
              <div className="text-center py-10 flex flex-col items-center">
                <CheckCircle size={56} className="text-emerald-500 mb-5 animate-pulse" />
                <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">Pesanan Dikirim!</h3>
                <p className="font-sans text-xs text-brand-secondary dark:text-zinc-300 mb-6 max-w-xs mx-auto">
                  Pesanan <span className="font-bold">#{orderId}</span> telah diformat. Pastikan Anda menyelesaikan pengiriman pesan di aplikasi WhatsApp Anda. Admin kami akan segera memproses pengiriman.
                </p>

                {/* Receipt Card Detail */}
                <div className="w-full bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-rose-950/5 dark:border-zinc-800 shadow-sm text-left mb-8 space-y-3 font-sans text-xs">
                  <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                    <span className="text-zinc-400">ID Pesanan:</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">#{orderId}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                    <span className="text-zinc-400">Penerima:</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">{customerName}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                    <span className="text-zinc-400">Total Belanja:</span>
                    <span className="font-bold text-brand-primary dark:text-rose-400">{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                <button
                  onClick={handleDone}
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all"
                  id="btn-cart-success-done"
                >
                  Selesai
                </button>
              </div>
            )}

          </div>

          {/* Footer of step 1 */}
          {checkoutStep === 'cart' && cart.length > 0 && (
            <div className="p-6 border-t border-rose-950/5 dark:border-zinc-800 bg-brand-surface dark:bg-zinc-950/40 space-y-4">
              <div className="flex justify-between items-center font-sans">
                <span className="text-sm text-brand-secondary dark:text-zinc-400 font-medium">Subtotal Belanja:</span>
                <span className="text-xl font-extrabold text-brand-primary dark:text-rose-400">{formatPrice(totalPrice)}</span>
              </div>
              <button
                onClick={() => setCheckoutStep('details')}
                className="w-full py-4 bg-brand-primary hover:bg-brand-primary-hover text-white rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-brand-primary/20"
                id="btn-cart-checkout"
              >
                Lanjut ke Pengiriman
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
