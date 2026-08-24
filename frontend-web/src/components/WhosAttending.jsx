import React from 'react';

const ATTENDEE_IMAGES = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC3wpxUtwl7gfScvk249oWTEHGVhBIr0lU_5cicyvdjOaUDboVuTUnSGy4n-xP6TrvdHTTjhIOc63TdRfZgGj4ZQNVskGCBB1K-1KsMd86ee0jpO6I87ZpmUKrYuUEXDEgiKnWh55IwGT2Dvd7pbUxCkI0yIcfCKnDJJB8BVtpGtNZYovKkhM19P3oUJ5XQ2z8LGKKzCd40pQkFHFNhVMAM8oTSZOCb1oiY18--qJ7ESHAHf7D4fWQH',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCCp4A6XUIaTs-a50HjuS_BmzgRzlPXphXQE9j5y_njBYlWY5Us6mOqNIqONwUPYc9vyYtpUJleTznAhMKco3ixprBVs4d_b1I62EeIn3_yN8vmL_ioYb5BDAPfVaOENTbAuWw-HXN8Me39NOrtozWHYzQqiX4W2YDk9DqRHR2TiDn3dlOtO_NZ9ZIhWveuwDxJxDzpa8siIP7Wh9PW7uSDrWXTQkSD7MTdh_up8X0167z-4QXBnXz-',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDHRRDL5-9gfNB66NV22og1croA4KqarPmMImAyrZYPubx4BI0AUbmykVV_CQB4RNYNjzPnuIJ5NiZpKf1ryB1UMbr8BGJ85Zs_oBC3H-N_Hy8g2eRBidzjescBTBGxcA-8MIWBekcz5q5G_npKfTnF09pTtF_0KNwpTgBkyviP9tJLznz7z-NRvqQj5nn6Wr7d7W_cdoXnSWZIWaGO9gjOQgKZNLy6tH7hIVun3jFVia0oMHV8wXXE',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD5GMo3DhzqIM4SYKvQDyQND8Z2RWvVkW1ntu7Y77lSjKi61pjFV3lzcFMrd9LnXzroJ-P2HUQtO9-X8r4jfd55nIzWmiu8kV6bT11oYeomlZNt_6TVlgGfmgRj3VrpCAPo7WW_GEs6abVOZaCPbua3tkqa_Zm_V7ypToLaFc7WhWSdpGPoJnv8FWuxapHzcJ4zof36AWr5PLwjKsAfYj-Nwj3J55wciim4StXxqZd5yCvl7CIrUX_C',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBp8Nm6zF7Pd2Hqp1uNnJsudIimuGjHlGhu05i-oGZqIQOCUHwBha4pVjB9OWYWkIMl7SJ0GRmsTEA-3ZeNwG8nf6Aj9DymUzHIMm4Dh5HkXOfB3v4u1K4kMHYdUqNwZoUrqD92dMaXl3ZjmTT1DRrhP5SFGT-x2RAFb785OWTfu3bi2TLmFHnW6k_ZhJQcghGFjfeSrKtfJ23kiPG4Bz2iSPH3BJ9-lWflvS8XZRqy0m5e5z7DAbRG',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAGV3HZlkoU644p1ZTNGJJL3PNZZXhNzUQo87w4EByQ-__u7D7fViYqD8AA3OyZlH2UymaW3xikbQza1KUc1zFp4zCGy2Mi-RQcFCkYJnKMTvmxKRpDvLcDYN4U7AlDCoc8OX0obmKK__TC5sBZpKj9Bjy0Swni9b3AKEgwqpnYkpooCzpolK56BXazp9frr7D5ZzpaxPAsqNub2fICDyqmrgcx235HwTdkFJ3t3O9eyc1G9AcGPX9-',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA7bVJ3USmt-V0glHe7J-IBbDJVcdtEI_jhBAGTu8TEcr3nRYMoFkP7LiU2O4PrmClWYmcjODvN-7J1QMFxt0SCuzQWVY5PJKNbkppiqWiHUSnT7b6qH67B381pIQwRth1LqAz-ygOXiKObnhc10hmYleeDfHfNeiVjyG6UAaXti6qNq_PMdE5tB0IgFYhtAYXvYqH9PvmShJxRptEI_oI-Ab9F_ln8q_9hqlvwfDKWN2f1qt3_Hfyt',
];

const ATTENDEE_NAMES = [
  'Alex W.',
  'Priya S.',
  'Jordan L.',
  'Ming C.',
  'Taylor R.',
  'Sam K.',
  'Riley M.',
];

const ATTENDEE_ROLES = [
  'VP Eng',
  'Staff SWE',
  'CTO',
  'AI Lead',
  'Product Dir',
  'DevRel',
  'Founder',
];

export default function WhosAttending() {
  return (
    <section className="flex flex-col gap-6 mb-12">
      <div className="flex justify-between items-center">
        <h2 className="text-headline-md text-on-surface">Who's Attending</h2>
        <a
          className="text-body-md text-primary font-medium hover:underline"
          href="#"
        >
          View all 1,200+
        </a>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-4">
        {ATTENDEE_IMAGES.map((src, i) => (
          <div
            key={i}
            className="aspect-square rounded-2xl overflow-hidden shadow-sm hover:-translate-y-1 transition-transform cursor-pointer relative group"
          >
            <img
              className="w-full h-full object-cover"
              src={src}
              alt={ATTENDEE_NAMES[i]}
            />
            <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center">
              <span className="text-table-header text-on-primary text-xs line-clamp-1">
                {ATTENDEE_NAMES[i]}
              </span>
              <span className="text-[10px] text-on-primary/80 line-clamp-1">
                {ATTENDEE_ROLES[i]}
              </span>
            </div>
          </div>
        ))}

        {/* +99 overflow */}
        <div className="aspect-square rounded-2xl bg-surface-container-high shadow-sm hover:-translate-y-1 transition-transform cursor-pointer flex items-center justify-center">
          <span className="text-table-header text-on-surface-variant">+99</span>
        </div>
      </div>
    </section>
  );
}
