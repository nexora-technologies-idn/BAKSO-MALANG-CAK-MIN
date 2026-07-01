export interface Product {
  id: string;
  name: string;
  category: 'Bakso' | 'Mie Ayam' | 'Minuman' | 'Paket Hemat';
  description: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isBestSeller?: boolean;
  isFavorit?: boolean;
  isHemat?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Reservation {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
}

export interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'bakso-spesial',
    name: 'Bakso Spesial Cak Min',
    category: 'Bakso',
    description: 'Campuran lengkap bakso urat, halus, tahu bakso, dan siomay goreng renyah.',
    price: 35000,
    rating: 4.9,
    reviewsCount: 125,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBF6B20Crp7EGBn2RkLsPgYXNYCq3SG3FCb5tecbWogke8tIpp7bmsgSaA-wkDtXGQhH21gv3HXcKkQOu34iEeOwr1ildQ10TYQD5P1b3zEQZhaiyUidv-dt12RrQRpcihh3Kg2k65YPBSX9x6b7qx_hD3KkntpNL352XDP1dNGtzAu41tjfKTWtwR__38ZF3t92ROXpdnBYgjvzOGeCQcXXXI8uGkd3QeCJ0b6kMa8MSN6BQUJMZBybv2f5FVfbFx-x6UwOoWVWET5',
    isFavorit: true
  },
  {
    id: 'bakso-super-komplit',
    name: 'Bakso Super Komplit',
    category: 'Bakso',
    description: 'Bakso urat jumbo, bakso halus, tahu bakso, dan siomay goreng renyah.',
    price: 35000,
    rating: 4.9,
    reviewsCount: 120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsppsNEY54uzxwglYQEGxQOHVgaj33fMgl221aQALD_xUP8MDbgom5VZ7B3YVErlRJbORcrY5pRiyd_1geIrKfGPbjCiLlRvB_X_SnHdeg3VMv31UUkvrjV5TNqdTWclf96CWZJTXx7yK3PU0KIZkwLsrKohgSZGhBT_uTuuVkx66phkxea4PQMq3moqN0CGShvzJ-DtI0_CbT_x6Yx2EZ0Lx59wOTGC-_T1BmcTej2sBWYz4GRMHhi94tsRgDSOXfjDbA2RCePJMX',
    isBestSeller: true
  },
  {
    id: 'mie-ayam-pangsit',
    name: 'Mie Ayam Pangsit Special',
    category: 'Mie Ayam',
    description: 'Mie kenyal home-made dengan ayam bumbu spesial dan pangsit goreng.',
    price: 28000,
    rating: 4.8,
    reviewsCount: 95,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqv-b2QGmM3qNVA3Bj9wb34fwMXWgQd--JRPh7sObKOkUhZJQ-iP0Pj9qXGeQEJVxFYIETc0v9mvTNLN7P8BkpLLkJRB7GUzZ3HVLVxa6KvScX9vKEKFmyJxjO5GDkiNFLKiPiIXiJhSms0tUasiffKL4G8NyI_HCqXBEQ3vtSnDERzqv43092fsqaytZRX_baF6Ii8oQG9xpWCKPvMJ6LpGRdTHE2x_mgP0aozYzRNEQiHdY2T4QfI7oRCt2QAWllAIs7Vme8bu0d',
    isBestSeller: true
  },
  {
    id: 'mie-ayam-jamur',
    name: 'Mie Ayam Jamur',
    category: 'Mie Ayam',
    description: 'Mie kenyal dengan topping ayam bumbu kecap dan jamur merang segar.',
    price: 28000,
    rating: 4.7,
    reviewsCount: 88,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ3h5gwXL8-xB5kuWfA6Vxnj0A2isWskEUerNFuLmS7gMqVe_vt7WidzGUMD0IvKTLW7DQPXWJp1OPoK5jS35Steb0D_K0gqKBsDIU5M93m2jp_H85a9Mo1Q4eT5lcmUobg1m_8P2SD_7hjlpL-Bmzrkdultqa9IbL7-cADcUV9s9W6fflW22nGbBGvwqjuTG3UdQenrA5Ew_MLJlBaxQwi5t-PUta_nIvjxxalcQmFGeWd-RTfwqXam84ogUYySuBpmbHBSoZnIIM'
  },
  {
    id: 'es-campur',
    name: 'Es Campur Serut',
    category: 'Minuman',
    description: 'Segarnya buah pilihan dengan sirup rahasia dan es serut halus.',
    price: 18000,
    rating: 5.0,
    reviewsCount: 142,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ4OrD-boKbViPix4slfXLQ9TJ3D1292NLX3x6uzN0MY3u5skhr_nSGXRwgmtoyCMK5uaiT5TlB_sGoMKJluRbNrG6bNvUCdUd-DmihJUizRJnkQ0lSotza930Y0n9VmJFfii2HX3Xp73Poes8y1w_nJLRtvlhLdbcY0LNZWQHr1iCcVrxSo1I4o1MXembp9Hu12kKgQ5vSESJNaMQuSzvMs_M8Eb3sW9TBka7r6RiGHyevdcYDPPfU7dunnclC2GmgmiFnXRAUS-I',
    isBestSeller: true
  },
  {
    id: 'thai-tea',
    name: 'Thai Tea Original',
    category: 'Minuman',
    description: 'Teh khas Thailand dengan paduan susu kental manis yang pas.',
    price: 15000,
    rating: 4.8,
    reviewsCount: 110,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9D9BcI4jg95G92kS6p0a8A-Fu-bxEaip9GW4mJpVDxweok_XCo6Lkzr-ffCb9mPqR8a1pfQot0Qa5zJdFiBVV8cyXcUaqRB-B6BOPbp2mkp7fTMoNa8Tq051sSARh13MvCYgQA4m_OAagM6bAYtAXi9avKVd_WWvJ5sTAsxXe5Y-yxwo56vTh4tes9FEsgf0D6LuVkqxOqRqXSzEBTKsRiuRpBgQlF0rYVhJGp5WoZLvBVo20XmCoHn1KorrZrcNQQdep4yL3Kc1g'
  },
  {
    id: 'pangsit-goreng',
    name: 'Pangsit Goreng (5pcs)',
    category: 'Bakso',
    description: 'Camilan renyah isi daging ayam dan udang, disajikan dengan saus asam manis.',
    price: 15000,
    rating: 4.9,
    reviewsCount: 150,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCv8_CrDDnfBwf7nxhk7RYYphrkRaFz2UEmCnZFHGFr7uxZ9JGGF93mEyDbrajqr59qlb-0fOxjNnxf2olzzuZX-d-FBvjmyDNX31xVe7bz9achFo-z0OCTplR-rojeGXgSc7_JQdYWV0slWadJ8sIcDddppa4jxwZJPJiyRhwhZyQ1-8TvDm1ZHtdWX-AQaZLbcbgxLK8omO3Vc7tdPZXv9GLKyQI6BGVOtCW6pXmdFPm0kJqrLnt3ErJTLpORap0JKdBOTgj7P6t7'
  },
  {
    id: 'bakso-urat-jumbo',
    name: 'Bakso Urat Jumbo',
    category: 'Bakso',
    description: 'Bakso urat ukuran besar dengan tekstur kasar yang memuaskan.',
    price: 32000,
    rating: 4.9,
    reviewsCount: 115,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-ThV-k_Pr2h3O9z6xAPXGffqY4NIkyX0S9kR0irb3T6gzgX6NNh-vLzc6hsI63_eFS5SkjZ-7sdFNwirs-RBM28fPK979-pOcLjed7MvLpBtkPX5vtMqz8-THDlgJAgiUZI_w5OMytZJc7y0kEgEm2tTgmxY2r9SGhE1fScoL728h_Tu15TDyg755PykFWrzuBIyKsZIE34qwAvpvv8hYjeRpB71mvMFHTb9QBVmql9g0tTEOsTeKrvBCmtb9do4hyK6fSn2HSnuA'
  },
  {
    id: 'bakso-urat-granat',
    name: 'Bakso Urat Granat',
    category: 'Bakso',
    description: 'Bakso urat dengan isian cabai rawit melimpah bagi pecinta pedas.',
    price: 32000,
    rating: 5.0,
    reviewsCount: 200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBW0TfxT8baf8IwmcrTJeSv5CMsAsPPEQXlehXnDrwqHdcVS9YyahLaTaG86mOI0WydaRhoMls9JmVZlTWA6KzCCvyLS5mUx9jSTJ_r72v6YdpKQ5Z76XgdG9q9P4bErf2Dwwn6Gb2Ax5QSx2cwlDOk8x_E2q1V-H2gJgKE9nO8neLnMhgTOgA8y6SszI4_UlsXj0kbbdBx1P-DxIJT9dP3IctWA3GFDZKSU7piAJLlH_UP8DCqj-IapmHTufl1_nPuilNglWB7K2EZ',
    isBestSeller: true
  },
  {
    id: 'paket-mantap-1',
    name: 'Paket Mantap 1',
    category: 'Paket Hemat',
    description: 'Bakso Malang Komplit + Teh Manis (Es/Hangat). Lebih hemat!',
    price: 42000,
    rating: 4.9,
    reviewsCount: 165,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq6okHB2xwgnRsYPQawjPm1f0ADg3fkLLrc1RBuFQm6gfe9xSrOIzuAJ2GsZfbDIRPLsIxJxW9QBFKWDx3VGy87Id_NnJa40_opzOPeqS833saG4D2GPLbCJAniwy7f_VhWY2nUVtrK1Uc6747EXzs6GSyjQ8UWmvjVEeyc2jIh0VocWA30fQbnimgCq6DSCtbRm59Gfa7xqvsGT4yzLfUEpMzpHO7QWVoECEUQoqLnGMMkToa3oHWPGzoxKLspOnKyqTu_yPaWAV5',
    isHemat: true
  },
  {
    id: 'bakso-soto',
    name: 'Bakso Soto',
    category: 'Bakso',
    description: 'Perpaduan kuah soto kuning yang segar dengan bakso sapi pilihan.',
    price: 30000,
    rating: 4.8,
    reviewsCount: 92,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrbdECiEEhfDNcVDyYhKog_edC2fzAH4md3zkP2mu5YMYU0pei1CZKQEYKYJYW8Fpdb2e7hCnPOwQcKJqAAjce2G0OAtY3msHCYMfGwRv96jJcb4SuWgIyVNnxZqIU9Hd9HFF0VOE9lGSwQge6VzpoJT3Q6ZcPPMR4rCxCbT0drkJVrjk3yGRsV8izmDp_Wtr_7irQnwAbhUhBoFbaJHPE5pfyeM4DpPVI_g_MkQyw9b7ijWhxW2Em61KHlXpduo_DfeBL4jj107G6'
  }
];

export const REVIEWS: Review[] = [
  {
    name: 'Andini Putri',
    role: 'Food Vlogger',
    text: '"Kuahnya bener-bener gurih tanpa berlebihan micin. Bakso uratnya juara, kerasa banget dagingnya. Tempatnya juga nyaman buat bawa keluarga."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtFXAiwTG_WBNrZgvPALzMg7ifhMyxULyLzOcW5cSV29zEq0TAaY2Y778J95OdWD3pEoTJozsd_UQh1aW_3ItjP3Nkxs2fqkaMyj1qUCCHqPR9DaQF_Bcg9Maile6pnAmtZikfm9b1LeFoMVJ9w_l-3o7JXcDpIuoBxdnyo9RHN22ND4PzJRg1NP3eOw_tBefgT8ivvjJQBXzpSIiehFfq1nLY4bfEVrdruqSlOJoSk4CBGdzIg9wiwl_bRAqkAjPjW5HXb7FwR1D2'
  },
  {
    name: 'Budi Santoso',
    role: 'Pecinta Kuliner',
    text: '"Akhirnya nemu Bakso Malang yang rasanya asli banget kayak di Malang sana. Pangsit gorengnya renyah banget dan nggak berminyak."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8cUr0A5suOuU92_pK2spBCtEBLPaQyZ47qfLo0bfTgCb2C1Cmo3AUMYFoN93Xqdk-bxQYZOo3kstGqjk3uJYSCSNpdw4nG8OY6jIlLyPcIt83yV9AziEB8bBWWXj6qUCQd_Ak6Z7U3UYm6-0yKtYsl4GV9ZhRJlI2ROv1z3xLihWu2eLzt-diIkseY7YhDkyMc9orExiA6KDZFD-vs57fmH63P5HNtCqncXUqpqPWX0wXf_C8ZSdgDz7ZpuRUap1iXDJ3vJtGdZ2b'
  },
  {
    name: 'Reza Wijaya',
    role: 'Graphic Designer',
    text: '"Service-nya ramah dan cepat. Packaging untuk take away juga rapi banget, kuahnya nggak bocor. My go-to bakso place!"',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoC_OKb6U0hwgLQghXHus3x7jOCqSEpODpPjknvmNUFp6FmNPCNEKe1jTyPc8ni0j9W0FHPg8niJv2ymtmSvnH56HX_oZp0YD4wkoH8Hk7rosYma5oztKTai2HG9z-D4wjTbzq7XwD9Whcv_FoM_ds2GidFiO2G8uxOhH01X-cMiM0Pipib4_Rwilk2FhkFdea-FjO3aWj4dhajmpZVgCYlYGLwS9EMbiRl9UaqURjjizkslnrIdwruPZ8T11TCP3_SvEcK8JCnXjB'
  }
];
