<template>
  <div>
    <div id="modal" class="container">
      <div class="modalBox">
        <h1 class="BMIShow">{{ props.bmi }}</h1>
        <p class="desc" dir="rtl">
          شاخص توده بدنی (BMI) درحالت <span id="changeColor">{{ state }}</span> است.
        </p>
        <div class="Recommendation">
          <div class="title" id="changeColor">توصیه:</div>
          <p class="desc">
            {{ recomend }}
          </p>
        </div>
        <div class="btn" @click="$emit('closeModal')">بستن</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import changeTheme from '~/changeTheme';
const props = defineProps(["bmi", "state"]);
let recomend = ref("");
let state = ref("نرمال");
let fatRecomend =
  "وضعیت شما مناسب نیست و اضافه وزن دارید و می بایست که برای رسیدن به وضعیت عادی تمرین های زیر را نجام دهید";
let normalRecomend = "وضعیت شما عادی است و نیازی به تمرین و ورزش خاصی ندارید .";

if (props.state) {
  recomend.value = fatRecomend;
  changeTheme('#FF8255')
} else {
  recomend.value = normalRecomend;
  changeTheme('#0CD174')
}

if (props.state) {
  state.value = ' اضافه وزنی';
  
} else {
  state.value = 'نرمال';
}
</script>

<style scoped>
@import url("~/assets/CSS/modal.css");
@import url("~/assets/CSS/global.css");

</style>