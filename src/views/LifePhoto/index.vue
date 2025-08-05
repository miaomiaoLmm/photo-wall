<script setup lang="ts">
import { ref } from 'vue'
const images = ref([
  {
    url: '../../src/assets/life-images/d917c92e663c5ed0bb577c7ded73e4ec.png',
    title: '图片1',
    width: 800,
    height: 700,
  },
  {
    url: '../../src/assets/life-images/e801b9572f0b0c02a52952b01adab967.jpg',
    title: '图片2',
    width: 400,
    height: 300,
  },
  {
    url: '../../src/assets/life-images/b52c447ad472d51adbdde1a83f550ac2.jpg',
    title: '图片3',
    width: 400,
    height: 200,
  },
  {
    url: '../../src/assets/life-images/f93243224dc37674dfca5874fe089c60.jpg',
    title: '图片4',
    width: 400,
    height: 500,
  },
  {
    url: '../../src/assets/life-images/f881cfe7de9a576aaeea6ee0d1d24823.jpg',
    title: '图片5',
    width: 300,
    height: 500,
  },
  {
    url: '../../src/assets/life-images/f881cfe7de9a576aaeea6ee0d1d24823.jpg',
    title: '图片5',
    width: 400,
    height: 300,
  },
  {
    url: '../../src/assets/life-images/f881cfe7de9a576aaeea6ee0d1d24823.jpg',
    title: '图片5',
    width: 600,
    height: 300,
  },
  {
    url: '../../src/assets/life-images/f881cfe7de9a576aaeea6ee0d1d24823.jpg',
    title: '图片5',
    width: 900,
    height: 500,
  },
  {
    url: '../../src/assets/life-images/f881cfe7de9a576aaeea6ee0d1d24823.jpg',
    title: '图片5',
    width: 700,
    height: 500,
  },
  {
    url: '../../src/assets/life-images/f881cfe7de9a576aaeea6ee0d1d24823.jpg',
    title: '图片5',
    width: 400,
    height: 500,
  },
  // 更多图片...
])
</script>
<template>
  <div class="flex-waterfall">
    <img
      v-for="(img, index) in images"
      :key="index"
      :src="img.url"
      :style="{
        width: img.width + 'px',
        height: img.height + 'px',
      }"
    />
  </div>
</template>

<style scoped lang="scss">
.flex-waterfall {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: flex-start;
}

.flex-waterfall img {
  display: block;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  object-fit: cover; /* 可选，控制图片填充方式 */
}
</style>
