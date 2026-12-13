<script setup lang="ts">
import { Check, Star, ArrowRight, Truck, CreditCard } from 'lucide-vue-next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const plans = [
  {
    name: '方案一',
    subtitle: '以生活用品為主',
    deliveryBenefit: '全台免費送貨到府',
    description: '依當年實際領到紀念品的公司家數平均分配，不收代領費。',
    features: [
      '您可以從當年的熱門物品中挑選，我們會幫您裝箱',
      '以實體物品為主，不能選超商卡',
      '如果沒選滿，剩餘的份數會搭配有使用期限的物品和票券',
      '送貨前會做最後核對',
      '全台免費送貨到府',
    ],
    highlight: '物品愛好者首選',
    popular: true,
  },
  {
    name: '方案二',
    subtitle: '只領超商卡',
    cardBenefit: '總金額年年破萬',
    description: '適合租屋或家裡放不下大量生活用品的人。',
    features: [
      '需先申請，通過審核後才能選用',
      '只領當年的 7-ELEVEN 和全家超商卡，不領實體物品',
      '名額依各倉庫的空間而定',
      '同住的家人可以一半選方案一，一半選方案二',
    ],
    highlight: '租屋族首選',
    popular: false,
  },
  {
    name: '方案三',
    subtitle: '全部代領，不挑品項',
    description: '適合想把能領的紀念品都收下、不想逐件挑選的人。',
    features: [
      '名單上符合資格的紀念品都幫您代領，領到什麼就收到什麼',
      '須由大倉物流送貨到府',
      '代領費 10 元',
      '物流費 5 元，包含印條碼、登記、核對、裝箱和送貨到府',
    ],
    highlight: '想省心就選這個',
    popular: false,
  },
]

const traditionalPricing = [
  { range: '價值 1-35 元', fee: '10 元' },
  { range: '價值 36-99 元', fee: '20 元' },
  { range: '價值 100 元以上', fee: '30 元' },
]
</script>

<template>
  <section id="plans" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center mb-16">
        <span class="text-emerald-600 font-semibold tracking-wide uppercase">Pricing Plans</span>
        <h2 class="mt-2 text-3xl md:text-4xl font-bold text-gray-900">方案說明</h2>
        <p class="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          想領多家公司的紀念品，可以選下面三種方案。只想領其中幾家，也可以指定公司，代領費依紀念品的價值而定。
        </p>
      </div>

      <!-- Main plans -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <Card
          v-for="plan in plans"
          :key="plan.name"
          :class="[
            'relative transition-all duration-300 hover:shadow-xl',
            plan.popular 
              ? 'border-emerald-500 bg-gradient-to-b from-emerald-50 to-white' 
              : ''
          ]"
        >
          <!-- Popular badge -->
          <Badge 
            v-if="plan.popular"
            class="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500"
          >
            <Star class="w-3 h-3 mr-1" />
            推薦方案
          </Badge>

          <CardHeader class="text-center">
            <CardTitle class="text-2xl">{{ plan.name }}</CardTitle>
            <CardDescription class="text-emerald-600 font-medium">{{ plan.subtitle }}</CardDescription>
          </CardHeader>

          <CardContent>
            <div
              v-if="plan.deliveryBenefit"
              class="mb-6 flex items-center gap-3 rounded-xl bg-emerald-700 px-4 py-4 text-white"
            >
              <Truck class="h-8 w-8 flex-shrink-0" aria-hidden="true" />
              <div>
                <p class="text-2xl font-extrabold leading-snug">{{ plan.deliveryBenefit }}</p>
                <p class="mt-1 text-sm text-emerald-50">全台配送，運費 0 元</p>
              </div>
            </div>

            <div
              v-if="plan.cardBenefit"
              class="mb-6 flex items-center gap-3 rounded-xl bg-amber-100 px-4 py-4 text-amber-950 ring-1 ring-inset ring-amber-300"
            >
              <CreditCard class="h-8 w-8 flex-shrink-0 text-amber-800" aria-hidden="true" />
              <div>
                <p class="text-2xl font-extrabold leading-snug">{{ plan.cardBenefit }}</p>
                <p class="mt-1 text-sm text-amber-900">7-11・全家超商卡</p>
              </div>
            </div>

            <p class="text-gray-600 text-center mb-6">{{ plan.description }}</p>

            <div class="space-y-3 mb-8">
              <div 
                v-for="feature in plan.features" 
                :key="feature"
                class="flex items-start gap-3"
              >
                <Check class="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span
                  :class="feature === plan.deliveryBenefit ? 'text-lg font-bold text-emerald-800' : 'text-gray-700'"
                >{{ feature }}</span>
              </div>
            </div>

            <div class="text-center">
              <Badge variant="secondary" class="bg-emerald-100 text-emerald-700">
                {{ plan.highlight }}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Traditional pricing -->
      <div class="bg-gray-50 rounded-2xl p-8">
        <h3 class="text-2xl font-bold text-gray-900 text-center mb-8">只領指定公司的紀念品</h3>
        
        <div class="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <Card 
            v-for="item in traditionalPricing"
            :key="item.range"
            class="text-center hover:shadow-lg transition-shadow"
          >
            <CardContent class="pt-6">
              <p class="text-gray-600 mb-2">{{ item.range }}</p>
              <p class="text-3xl font-bold text-emerald-600">{{ item.fee }}</p>
              <p class="text-sm text-gray-500">代領費</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <!-- CTA -->
      <div class="mt-12 text-center">
        <p class="text-lg text-gray-600 mb-6">
          想了解更多？歡迎聯繫我們
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            as-child
            size="lg"
            class="text-lg"
          >
            <a href="tel:0982571134">
              聯絡贊哥 0982-571-134
              <ArrowRight class="w-5 h-5 ml-2" />
            </a>
          </Button>
          <Button 
            as-child
            size="lg"
            variant="secondary"
            class="bg-green-500 hover:bg-green-600 text-white text-lg"
          >
            <a 
              href="https://line.me/R/ti/p/@792nvftc"
              target="_blank"
            >
              LINE: @792nvftc
              <ArrowRight class="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>
