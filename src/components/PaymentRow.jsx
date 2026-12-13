function PaymentRow({ label, amount }) {
  return (
    <div className="flex justify-between gap-2 text-body-sm">
      <span className="text-neutral">{label}</span>
      <span className="font-semibold">{amount}</span>
    </div>
  );
}

export default PaymentRow;
