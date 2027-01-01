import GiftVoucher, { DarkOpaLogo } from '@/components/GiftVoucher';

export default function OpaGiftVoucherPage() {
  return (
    <GiftVoucher
      title="Gift vouchers"
      intro="Give someone dinner and drinks by the river."
      name="Opa Bar + Mezze"
      cardClassName="bg-mint"
      cardBrand={<DarkOpaLogo />}
      cardNote="Brisbane riverfront dining"
      description="Buying gifts can be tricky, but with an Opa Bar + Mezze gift card you're giving your friends and family something they'll truly enjoy."
      messagePlaceholder="Wishing you a wonderful celebration at Opa Bar!"
      terms={[
        'Gift cards are redeemable for food, beverages and dining services at Opa Bar + Mezze Brisbane.',
        'Vouchers are valid for 3 years from the date of issue.',
        'Vouchers cannot be exchanged for cash or refunded.',
        'Please present your digital voucher code on arrival or when booking your table.',
      ]}
    />
  );
}
