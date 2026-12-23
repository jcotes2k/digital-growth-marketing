// deno-lint-ignore-file no-explicit-any
/** Credits the referring affiliate with their commission for one confirmed payment. */
export async function processAffiliateCommission(
  supabase: any,
  userId: string,
  plan: string,
  amount: number,
) {
  try {
    const { data: subscription } = await supabase
      .from('user_subscriptions')
      .select('referred_by')
      .eq('user_id', userId)
      .maybeSingle();

    if (!subscription?.referred_by) return;

    const { data: affiliate } = await supabase
      .from('affiliates')
      .select('*')
      .eq('affiliate_code', subscription.referred_by)
      .eq('is_active', true)
      .maybeSingle();

    if (!affiliate) return;
    // Nobody earns commission on their own purchase.
    if (affiliate.user_id === userId) return;

    const commissionRate = affiliate.commission_rate || 0.10;
    const commissionAmount = Math.round(amount * commissionRate * 100) / 100;

    const { error: referralError } = await supabase.from('affiliate_referrals').insert({
      affiliate_id: affiliate.id,
      referred_user_id: userId,
      referred_plan: plan,
      payment_amount: amount,
      commission_amount: commissionAmount,
      status: 'approved',
    });

    if (referralError) {
      console.error('Error creating referral record:', referralError.message);
      return;
    }

    const { error: updateError } = await supabase
      .from('affiliates')
      .update({
        total_earned: (Number(affiliate.total_earned) || 0) + commissionAmount,
        pending_payout: (Number(affiliate.pending_payout) || 0) + commissionAmount,
      })
      .eq('id', affiliate.id);

    if (updateError) console.error('Error updating affiliate earnings:', updateError.message);
  } catch (error) {
    console.error('Error processing affiliate commission:', (error as Error).message);
  }
}
