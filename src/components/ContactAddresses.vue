<script setup lang="ts">
const locations = [
  { name: '辦公室', addresses: ['台北市民生東路三段31號11樓'] },
  { name: '北市倉庫', addresses: ['台北市承德路三段36號7樓', '台北市承德路三段36號8樓'] },
  { name: '新北倉庫', addresses: ['新北市板橋區民治街71巷60弄4號4樓'] },
]
</script>

<template>
  <dl class="@container space-y-3">
    <div v-for="location in locations" :key="location.name" class="@sm:grid @sm:grid-cols-[5em_1fr]">
      <dt class="font-semibold text-white">{{ location.name }}</dt>
      <dd v-for="address in location.addresses" :key="address" class="text-balance @sm:col-start-2">
        {{ address }}
      </dd>
    </div>
  </dl>
</template>
