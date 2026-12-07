const PROGRAMS = [
      {
        id: 'ogrenme-guclugu',
        title: 'Öğrenme Güçlüğü Destek Eğitim Programı',
        type: 'bireysel-grup',
        typeLabel: 'Bireysel – Grup',
        icon: 'book-open',
        summary: 'Okuma, yazma, matematiksel akıl yürütme ve dikkat becerilerini güçlendirmeye yönelik yapılandırılmış destek eğitimi.',
        points: [
          'Fonolojik farkındalık, akıcı okuma ve okuduğunu anlama çalışmaları',
          'Yazı yazma, görsel-motor koordinasyon ve temel matematik becerileri',
          'Dikkat, bellek ve çalışma alışkanlığı geliştirme stratejileri'
        ]
      },
      {
        id: 'dil-konusma',
        title: 'Dil ve Konuşma Bozukluğu Destek Eğitim Programı',
        type: 'bireysel-grup',
        typeLabel: 'Bireysel – Grup',
        icon: 'message-square-heart',
        summary: 'Alıcı ve ifade edici dil gelişimi, artikülasyon, akıcı konuşma ve iletişim becerilerini destekleyen bireysel ve grup seansları.',
        points: [
          'Sesletim (artikülasyon) ve sesbilgisel farkındalık çalışmaları',
          'Gecikmiş konuşma ve sözcük dağarcığı geliştirme',
          'Sosyal iletişim ve akıcı konuşma destek uygulamaları'
        ]
      },
      {
        id: 'otizm-spektrum',
        title: 'Otizm Spektrum Bozukluğu Destek Eğitim Programı',
        type: 'bireysel-grup',
        typeLabel: 'Bireysel – Grup',
        icon: 'puzzle',
        summary: 'Sosyal etkileşim, ortak dikkat, iletişim ve günlük yaşam becerilerini bilimsel temelli yaklaşımlarla geliştiren program.',
        points: [
          'Ortak dikkat, taklit ve işlevsel iletişim becerileri',
          'Duyusal düzenleme ve oyun temelli sosyal etkileşim',
          'Öz bakım ve günlük yaşam bağımsızlık becerileri'
        ]
      },
      {
        id: 'bedensel-yetersizlik',
        title: 'Bedensel Yetersizliği Olan Bireyler İçin Destek Eğitim',
        type: 'bireysel',
        typeLabel: 'Bireysel',
        icon: 'activity',
        summary: 'Kaba ve ince motor gelişimi, denge, koordinasyon ve fiziksel bağımsızlığı artırmaya yönelik birebir rehabilitasyon.',
        points: [
          'Duruş, denge ve yürüme becerilerini destekleyici egzersizler',
          'El-göz koordinasyonu ve ince motor beceri çalışmaları',
          'Günlük yaşam aktivitelerinde bağımsızlığı artırıcı uygulamalar'
        ]
      },
      {
        id: 'zihinsel-yetersizlik',
        title: 'Zihinsel Yetersizliği Olan Bireyler İçin Destek Eğitim',
        type: 'bireysel-grup',
        typeLabel: 'Bireysel – Grup',
        icon: 'brain',
        summary: 'Bilişsel gelişim, kavram öğrenimi, öz bakım ve toplumsal uyum becerilerini adım adım destekleyen eğitim modülü.',
        points: [
          'Temel kavramlar, eşleme, sınıflama ve problem çözme',
          'Öz bakım, güvenlik ve bağımsız yaşam becerileri',
          'Sosyal kurallar ve akran iletişimi grup çalışmaları'
        ]
      }
    ];

    const FAQS = [
      {
        q: 'Millî Eğitim Bakanlığı destekli ücretsiz eğitimden nasıl yararlanabilirim?',
        a: 'Rehberlik ve Araştırma Merkezi (RAM) tarafından düzenlenen Özel Eğitim Değerlendirme Kurulu Raporu ile M.E.B. onaylı kurumumuzdaki destek eğitim programlarından devlet desteği kapsamında yararlanabilirsiniz. Başvuru ve randevu adımlarında kurumumuz size rehberlik etmektedir.'
      },
      {
        q: 'Ön değerlendirme ve kurum ziyareti için randevu almam gerekir mi?',
        a: 'Size en uygun uzmanımızla verimli bir görüşme yapabilmemiz için (0332) 512 03 32 veya (0532) 553 20 00 numaralarımızdan ya da sayfadaki iletişim formundan önceden randevu oluşturmanızı öneririz.'
      },
      {
        q: 'Çalışma saatleriniz nelerdir?',
        a: 'Kurumumuz Pazartesi’den Cumartesi’ye her gün 08:00 – 17:00 saatleri arasında hizmet vermektedir. Pazar günleri kapalıdır.'
      },
      {
        q: 'Kurumunuz Beyşehir içinde nerede bulunuyor?',
        a: 'Merkezimiz Yeni Mahalle 41353. Sokak Tekin Apt Sitesi No: 2 İç Kapı No: 1, Beyşehir / Konya adresinde yer almaktadır.'
      }
    ];

    let activeFilter = 'all';

    function renderPrograms() {
      const grid = document.getElementById('programs-grid');
      const filtered = activeFilter === 'all'
        ? PROGRAMS
        : PROGRAMS.filter(p => p.type === activeFilter);

      grid.innerHTML = filtered.map(p => `
        <article class="card-hover rounded-3xl bg-white border border-[#E6E0D8] p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <div class="w-11 h-11 rounded-2xl bg-[#E9F5EE] text-[#2D6A4F] flex items-center justify-center">
                <i data-lucide="${p.icon}" class="w-5 h-5"></i>
              </div>
              <span class="px-3 py-1 rounded-full text-[11px] font-semibold ${p.type === 'bireysel' ? 'bg-[#FDF0EB] text-[#D97757]' : 'bg-[#F3EFEA] text-[#3E4C59]'}">
                ${p.typeLabel}
              </span>
            </div>
            <h3 class="text-lg font-bold text-[#1F2933] leading-snug">${p.title}</h3>
            <p class="text-sm text-[#52606D] mt-2.5 leading-relaxed">${p.summary}</p>
          </div>
          <div class="mt-6 pt-4 border-t border-[#F3EFEA] flex items-center justify-between">
            <button type="button" data-program-id="${p.id}" class="open-program-btn inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D6A4F] hover:text-[#1B4332]">
              Program Detayı
              <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
            </button>
          </div>
        </article>
      `).join('');

      if (window.lucide) lucide.createIcons();
    }

    function renderFaqs() {
      const list = document.getElementById('faq-list');
      list.innerHTML = FAQS.map((item, idx) => `
        <div class="accordion-item rounded-2xl border border-[#E6E0D8] bg-[#FAF8F5] overflow-hidden ${idx === 0 ? 'active' : ''}">
          <button type="button" class="accordion-trigger w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#1F2933]">
            <span>${item.q}</span>
            <i data-lucide="chevron-down" class="accordion-icon w-5 h-5 text-[#2D6A4F] shrink-0"></i>
          </button>
          <div class="accordion-content px-5">
            <p class="pb-4 text-sm text-[#52606D] leading-relaxed">${item.a}</p>
          </div>
        </div>
      `).join('');
      if (window.lucide) lucide.createIcons();
    }

    function openModal(programId) {
      const prog = PROGRAMS.find(p => p.id === programId);
      if (!prog) return;
      document.getElementById('modal-badge').textContent = 'M.E.B. Onaylı · ' + prog.typeLabel;
      document.getElementById('modal-title').textContent = prog.title;
      document.getElementById('modal-desc').textContent = prog.summary;
      document.getElementById('modal-points').innerHTML = prog.points
        .map(pt => `<li class="flex items-start gap-2"><span class="text-[#2D6A4F] font-bold">•</span><span>${pt}</span></li>`)
        .join('');

      const applyLink = document.getElementById('modal-apply-link');
      applyLink.onclick = () => {
        const select = document.getElementById('program-select');
        for (const opt of select.options) {
          if (opt.value.toLowerCase().includes(prog.title.split(' ')[0].toLowerCase())) {
            select.value = opt.value;
            break;
          }
        }
        closeModal();
      };

      document.getElementById('program-modal').classList.remove('hidden');
    }

    function closeModal() {
      document.getElementById('program-modal').classList.add('hidden');
    }

    document.addEventListener('DOMContentLoaded', () => {
      renderPrograms();
      renderFaqs();
      if (window.lucide) lucide.createIcons();

      // Mobil menü
      const menuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
      });

      // Program filtreleri
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeFilter = btn.dataset.filter;
          document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('bg-white', 'text-[#1F2933]', 'shadow-sm');
            b.classList.add('text-[#52606D]');
          });
          btn.classList.add('bg-white', 'text-[#1F2933]', 'shadow-sm');
          btn.classList.remove('text-[#52606D]');
          renderPrograms();
        });
      });

      // Program modal delegasyonu
      document.getElementById('programs-grid').addEventListener('click', (e) => {
        const btn = e.target.closest('.open-program-btn');
        if (btn) openModal(btn.dataset.programId);
      });
      document.getElementById('close-modal-btn').addEventListener('click', closeModal);
      document.getElementById('modal-close-secondary').addEventListener('click', closeModal);
      document.getElementById('program-modal').addEventListener('click', (e) => {
        if (e.target.id === 'program-modal') closeModal();
      });

      // SSS Akordeon
      document.getElementById('faq-list').addEventListener('click', (e) => {
        const trigger = e.target.closest('.accordion-trigger');
        if (!trigger) return;
        const item = trigger.closest('.accordion-item');
        const wasActive = item.classList.contains('active');
        document.querySelectorAll('.accordion-item').forEach(el => el.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
      });

      // İletişim Formu
      const form = document.getElementById('contact-form');
      const successBox = document.getElementById('form-success');
      const successText = document.getElementById('form-success-text');
      const waLink = document.getElementById('whatsapp-direct-link');

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('parent-name').value.trim();
        const phone = document.getElementById('parent-phone').value.trim();
        const program = document.getElementById('program-select').value;
        const note = document.getElementById('message-note').value.trim();

        const waMsg = `Merhaba, ben ${name} (${phone}). ${program} hakkında ön değerlendirme bilgisi almak istiyorum.${note ? ' Not: ' + note : ''}`;
        waLink.href = `https://wa.me/905325532000?text=${encodeURIComponent(waMsg)}`;
        successText.textContent = `Sayın ${name}, "${program}" için talebiniz hazırlandı. Dilerseniz aşağıdaki butonla doğrudan WhatsApp üzerinden kurumumuza iletebilir veya (0332) 512 03 32 numaralı hattımızı arayabilirsiniz.`;

        form.classList.add('hidden');
        successBox.classList.remove('hidden');
        if (window.lucide) lucide.createIcons();
      });

      document.getElementById('reset-form-btn').addEventListener('click', () => {
        form.reset();
        successBox.classList.add('hidden');
        form.classList.remove('hidden');
      });
    });
