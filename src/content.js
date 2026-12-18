const content = {
  brand: {
    name: '묶음나눔',
  },
  navigation: {
    label: '페이지 메뉴',
    links: [
      { href: '#problem', label: '이런 고민이 있나요?' },
      { href: '#how-it-works', label: '이용 방법' },
      { href: '#faq', label: '자주 묻는 질문' },
      { href: '#savings', label: '절약 비교' },
      { href: '#safety', label: '안전한 이용' },
    ],
    cta: '출시 소식',
  },
  hero: {
    eyebrow: '필요한 만큼, 더 가볍게',
    title: '대용량 생필품,\n필요한 만큼만 나눠 사세요.',
    description:
      '원하는 상품과 수량을 선택하고, 혼자 구매했을 때보다 얼마나 저렴한지 확인하세요.',
    cta: '출시 소식 먼저 받기',
    note: '필요한 수량만 골라 합리적으로',
    index: '01 / 06',
    visual: {
      label: '대용량 상품을 필요한 만큼 나누는 모습을 표현한 그림',
      topTag: '함께 나누면',
      cardLabel: '대용량 생필품',
      cardBottom: '필요한 만큼 나눠요',
      bottomTag: '내게 꼭 맞는 수량',
    },
  },
  problem: {
    eyebrow: '공감',
    title: '대용량은 저렴해도,\n혼자 쓰기에는 부담스러울 수 있어요.',
    description:
      '자취하거나 혼자 생활하면 필요한 만큼만 사고 싶어도 대용량 포장은 구매하기 부담스러울 수 있습니다.',
    items: [
      {
        number: '01',
        icon: '↗',
        text: '대용량을 다 쓰지 못할까 걱정돼요.',
      },
      {
        number: '02',
        icon: '＋',
        text: '필요한 만큼만 사고 싶은데 선택지가 제한적이에요.',
      },
      {
        number: '03',
        icon: '◇',
        text: '혼자 구매할 때와 나눠 구매할 때의 차이를 확인하고 싶어요.',
      },
    ],
  },
  steps: {
    eyebrow: '이용 방법',
    title: '원하는 상품을 고르고,\n필요한 수량만 선택하세요.',
    description:
      '대용량 상품을 나눔 단위로 나누어 받을 수 있는 방식으로 구성합니다.',
    symbols: ['⌕', '＋', '⌂'],
    items: [
      {
        number: '01',
        title: '상품 선택',
        description: '사고 싶은 대용량 상품을 둘러보세요.',
      },
      {
        number: '02',
        title: '수량 선택',
        description: '나에게 필요한 개수만 선택하세요.',
      },
      {
        number: '03',
        title: '나눔 배송',
        description: '인원 수에 맞춰 나누어 배송받으세요.',
      },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해 보세요.',
    items: [
      {
        question: '묶음나눔은 어떤 서비스인가요?',
        answer:
          '대용량 생필품을 나눔 단위로 나누어 필요한 수량만 구매할 수 있도록 준비 중인 서비스입니다.',
      },
      {
        question: '필요한 수량은 어떻게 선택하나요?',
        answer:
          '상품별 나눔 단위와 인원 수를 확인한 뒤 원하는 개수를 선택하는 방식으로 구성하고 있습니다.',
      },
      {
        question: '구매와 배송에 관한 내용은 어디서 확인하나요?',
        answer:
          '구매 전에 상품 수량, 참여 인원, 배송 및 나눔 과정에 필요한 안내를 확인할 수 있도록 제공할 예정입니다.',
      },
    ],
  },
  savings: {
    eyebrow: '절약 비교',
    title: '얼마나 저렴한지 직접 확인하세요.',
    description:
      '대용량 상품을 선택하고 수량을 나누어 받으면, 대용량 구매와 원하는 수량 구매의 가격 차이를 확인할 수 있습니다.',
    before: {
      label: '비교 전',
      title: '대용량 그대로',
      description: '혼자 구매했을 때의 대용량 상품 가격',
    },
    after: {
      label: '비교 후',
      title: '원하는 수량만',
      description: '묶음나눔에서 선택한 수량의 가격',
    },
    result: {
      label: '확인 항목',
      title: '선택한 수량 기준으로 절약되는 금액',
    },
  },
  safety: {
    eyebrow: '안전한 이용 안내',
    title: '나눔 과정도 차분하게\n확인할 수 있도록 안내합니다.',
    description:
      '수량 선택과 배송 과정에서 필요한 내용을 확인한 뒤 이용할 수 있도록 구성합니다.',
    items: [
      {
        number: '01',
        text: '원하는 상품과 수량을 선택하기 전에 구매 내용을 확인할 수 있습니다.',
      },
      {
        number: '02',
        text: '인원 수와 나눔 단위를 명확하게 안내합니다.',
      },
      {
        number: '03',
        text: '배송 및 나눔 과정에 필요한 정보를 확인할 수 있습니다.',
      },
    ],
  },
  launch: {
    eyebrow: '곧 만나요',
    title: '묶음나눔 출시 소식을\n먼저 받아보세요.',
    description:
      '대용량 상품을 필요한 수량만 나누어 구매할 수 있는 서비스를 준비 중입니다. 출시 소식을 이메일로 안내받을 수 있습니다.',
    note: '서비스 출시를 준비하고 있어요',
  },
  waitlist: {
    eyebrow: '출시 알림',
    title: '묶음나눔 소식을 가장 먼저 만나보세요.',
    description: '이메일을 등록하면 서비스 출시 소식을 안내해 드릴게요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력하세요.',
    submit: '등록하기',
    error: '이메일 주소 형식을 확인해 주세요.',
    done: '대기자로 등록되었습니다. 출시 소식을 보내드릴게요.',
    duplicate: '이미 등록된 이메일 주소입니다.',
    storageReadError: '저장된 등록 정보를 읽지 못했습니다. 새로 등록하면 목록을 다시 저장합니다.',
    storageWriteError: '브라우저 저장 공간에 등록 정보를 저장하지 못했습니다.',
    countLabel: '이 브라우저에서 등록된 대기자:',
    countUnit: '명',
  },
  footer: {
    copy: '필요한 만큼 나누는 새로운 소비',
    backToTop: '맨 위로',
  },
}

export default content
