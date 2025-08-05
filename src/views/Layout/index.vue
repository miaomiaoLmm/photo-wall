<script setup lang="ts">
import { ref } from 'vue'

const photoList = ref([
  '../../src/assets/images/d917c92e663c5ed0bb577c7ded73e4ec.png',
  '../../src/assets/images/e801b9572f0b0c02a52952b01adab967.jpg',
  '../../src/assets/images/b52c447ad472d51adbdde1a83f550ac2.jpg',
  '../../src/assets/images/f93243224dc37674dfca5874fe089c60.jpg',
  '../../src/assets/images/f881cfe7de9a576aaeea6ee0d1d24823.jpg',
])
</script>

<template>
  <div class="container">
    <el-carousel :interval="4000" type="card" height="800px">
      <el-carousel-item v-for="photo in photoList" :key="photo">
        <img :src="photo" />
      </el-carousel-item>
    </el-carousel>
    <div class="bg-button-box">
      <RouterLink to="/life/photo">
        <el-button
          default-text="看够了没,还想看不?"
          data-hover-text="点我,带你看点有趣的"
        ></el-button>
      </RouterLink>
    </div>
  </div>
</template>
<style scoped lang="scss">
.container {
  img {
    width: 100%;
    height: 100%;
  }
  .bg-button-box {
    margin: 50px;
    width: 100%;
    height: 300px;
    text-align: center;
    button {
      width: 300px;
      height: 100px;
      &::after {
        content: attr(default-text);
      }
      &:hover::after {
        content: attr(data-hover-text);
      }
    }
  }
}
</style>
