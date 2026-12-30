/**
 * SEO 配置數據
 * 為各頁面提供 meta 標籤、標題、描述
 */

export interface SEOConfig {
  title: string
  description: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
  keywords?: string
}

export const siteTitle = '大倉代領股東紀念品｜零股代領、送貨到府'
export const serviceDescription = '想買容易發紀念品的股票？大倉提供約 870 家公司的名單和操作教學。您自己下單，我們幫您領紀念品、送到家。'

export const seoConfigs: Record<string, SEOConfig> = {
  home: {
    title: siteTitle,
    description: `${serviceDescription}聯絡電話：0982-571-134`,
    keywords: '股東紀念品,代領,股東禮品,一股,零股代領',
    ogImage: 'https://stockgift.com.tw/images/dacang-logo-20261016.jpg'
  },
  services: {
    title: `服務介紹 | ${siteTitle}`,
    description: '從自己下單買零股、完成電子投票，到委託大倉領紀念品、送到家，四個步驟帶您看懂怎麼做。',
    keywords: '股東紀念品,代領服務,零股下單教學,物流配送'
  },
  plans: {
    title: `方案說明 | ${siteTitle}`,
    description: '想收生活用品、只領超商卡，或把能領的紀念品都收下？比較三種方案和指定公司代領的費用。',
    keywords: '生活用品,超商卡,代領費用,股東紀念品方案'
  },
  gallery: {
    title: `交貨實績 | ${siteTitle}`,
    description: '展示我們多年的代領實績，各類股東紀念品圖片，讓您安心選擇我們的服務。',
    keywords: '交貨,實績,紀念品圖片,代領成果'
  },
  announcements: {
    title: `公告 | ${siteTitle}`,
    description: '最新的服務公告、方案調整、文件上傳注意事項等重要通知。',
    keywords: '公告,通知,服務更新'
  },
  products: {
    title: `商品區 | ${siteTitle}`,
    description: '精選優質商品和伴手禮，為您的股東紀念品增添特色選項。支援線上選購。',
    keywords: '商品,禮品,伴手禮,購物'
  },
  recruitment: {
    title: `招募 | ${siteTitle}`,
    description: '加入我們的團隊！誠徵熱情、負責的夥伴，一起提供優質服務。',
    keywords: '招募,工作,職位,加入我們'
  },
  community: {
    title: `社群 | ${siteTitle}`,
    description: '加入我們的社群，獲得最新資訊、參與討論、享受會員優惠。',
    keywords: '社群,社團,連絡,Facebook,LINE'
  },
  upload: {
    title: `電投圖上傳 | ${siteTitle}`,
    description: '上傳電子投票委託書截圖，簡單便捷的文件管理系統。',
    keywords: '上傳,電投,委託書,文件'
  },
  contact: {
    title: `聯絡我們 | ${siteTitle}`,
    description: '聯絡大倉代領股東紀念品，電話：0982-571-134，LINE：@792nvftc。我們很樂意為您服務！',
    keywords: '聯絡,電話,LINE,客服,詢問'
  }
}

/**
 * 根據路徑獲取 SEO 配置
 */
export function getSEOConfig(path: string): SEOConfig {
  // 移除前導斜線並轉換為配置鍵
  const key = (path === '/' ? 'home' : path.replace(/^\/?/, '').split('/')[0]) as keyof typeof seoConfigs
  return (seoConfigs[key] as SEOConfig) || seoConfigs.home
}
