// Legacy selection and Telegram hand-off logic retained during the React UI migration.
export function mountLegacyApp(){

      'use strict';
      const plans = {
        silver: { label: 'سیلور', price: '۱٬۵۰۰٬۰۰۰ تومان در ماه' },
        gold: { label: 'گلد', price: '۲٬۰۰۰٬۰۰۰ تومان در ماه' }
      };
      const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
      const modal = document.getElementById('modal-backdrop');
      let selected = 'gold';
      let lastTrigger = null;
      function closeModal() {
        modal.classList.remove('open');
        if (lastTrigger) lastTrigger.focus();
      }
      function haptic() {
        try { if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred('light'); } catch (_) {}
      }
      function choose(planKey, trigger) {
        if (!plans[planKey]) return;
        lastTrigger = trigger || null;
        selected = planKey;
        document.querySelectorAll('.plan').forEach(el => el.classList.remove('selected'));
        document.getElementById(planKey + '-card').classList.add('selected');
        document.getElementById('selected-name').textContent = plans[planKey].label;
        document.getElementById('selected-price').textContent = plans[planKey].price;
        modal.classList.add('open');
        document.getElementById('confirm-choice').focus();
        haptic();
      }
      function requestText() {
        const p = plans[selected];
        return `سلام 👋\nبرای ثبت‌نام طرح ${p.label} نورست پیام می‌دم.\n💳 هزینه: ${p.price}\nلطفاً راهنمایی‌ام کنید. 🙏`;
      }
      function submitChoice() {
        const supportUrl = 'https://t.me/AdVanet?text=' + encodeURIComponent(requestText());
        if (tg && typeof tg.openTelegramLink === 'function') {
          tg.openTelegramLink(supportUrl);
          return;
        }
        window.location.href = supportUrl;
      }
      document.querySelectorAll('[data-plan]').forEach(button => {
        button.addEventListener('click', () => choose(button.dataset.plan, button));
      });
      document.getElementById('compare-cta').addEventListener('click', () => {
        document.getElementById('plans-anchor')?.scrollIntoView({behavior:'smooth', block:'center'});
      });
      document.getElementById('close-modal').addEventListener('click', closeModal);
      modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
      });
      document.getElementById('confirm-choice').addEventListener('click', submitChoice);
      if (tg) {
        try { tg.ready(); tg.expand(); } catch (_) {}
        try { tg.setHeaderColor('#08142f'); tg.setBackgroundColor('#08142f'); } catch (_) {}
      }
    
}
