import GiftVoucher from '@/components/GiftVoucher';

export default function TassisGiftVoucherPage() {
  return (
    <GiftVoucher
      title="Tassis Group vouchers"
      intro="One gift card for Opa, Massimo, Yamas and Rich & Rare."
      name="Tassis Group"
      cardClassName="bg-[#b09968]"
      cardBrand={<span className="text-3xl sm:text-[2.75rem] font-serif leading-none">Tassis Group</span>}
      cardNote="Redeemable at Opa Bar + Mezze and partners"
      description="Buying gifts can be tricky, but with a Tassis Group gift card you're giving your friends and family something they'll truly enjoy."
      messagePlaceholder="Enjoy your dining experience across Tassis Group venues!"
      terms={[
        'Redeemable across all participating Tassis Group venues including Opa Bar, Massimo, Yamas, and Rich & Rare.',
        'Valid for 36 months from the purchase date.',
        'Non-refundable and cannot be exchanged for cash.',
      ]}
    />
  );
}
