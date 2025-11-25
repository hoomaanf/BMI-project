<template>
  <div>
    <ModalBox
      :bmi="BMI"
      :state="isFat"
      v-if="showModal "
      @closeModal="showModalHandlear(false)"
    ></ModalBox>
    <div id="cardView" class="container">
      <div class="box">
        <h1 class="title">شاخص توده بدنی</h1>
        <div class="lrBoxs">
          <div class="boxChild left">
            <div class="title">وزن</div>
            <div class="detail">
              <span class="weight">{{ weight }}</span>
              <span class="kg">kg</span>
              <div class="bottonsContainer">
                <div class="btnM" @click="addWeight(false)">+</div>
                <div class="btnP" @click="addWeight(true)">-</div>
              </div>
            </div>
          </div>
          <div class="boxChild right">
            <div class="title">سن</div>
            <div class="detail">
              <span class="weight">{{ old }}</span>
              <div class="bottonsContainer">
                <div class="btnM" @click="addYears(false)">+</div>
                <div class="btnP" @click="addYears(true)">-</div>
              </div>
            </div>
          </div>
        </div>
        <div class="heightBox">
          <h1 class="title">قد</h1>
          <span class="height">{{ height }}</span>
          <span class="cm">cm</span>
          
          <div class="progressContainer">
            <div
            class="progressBarCapsool"
            @mousemove="progressHandlear($event)"
            @mousedown="(isDown = true), progressHandlear($event)"
            @mouseup="isDown = false"
            @blur="isDown = false"
            >
            <div class="progress"></div>
          </div>
        </div>
      </div>
      <div class="button" @click="calculateBMI(weight, height, old)">
        محاسبه کردن
      </div>
    </div>
  </div>
</div>
</template>

<script setup>
let weight = ref(1);
let old = ref(1);
let height = ref(30);
let isDown = ref(false);
let BMI;
let isFat = false;
let showModal = ref(false);
function addWeight(mines) {
  if (mines) {
    if (weight.value <= 1) {
      weight.value = 1;
    } else {
      weight.value--;
    }
  } else {
    weight.value++;
  }
}

function addYears(mines) {
  if (mines) {
    if (old.value <= 0) {
      old.value = 0;
    } else {
      old.value--;
    }
  } else {
    old.value++;
  }
}

function progressHandlear(event) {
  let clickPostion;
  let progressPersent;

  if (isDown.value) {
    clickPostion = event.offsetX;
    progressPersent = Math.floor((clickPostion / 630) * 100);
    height.value = progressPersent * 2 + 30;
    document.querySelector(
      ".container .box .heightBox .progressContainer .progress"
    ).style.width = `${progressPersent}%`;
  }
}

function calculateBMI(weight, height, old) {
  BMI = Math.floor(weight / (height / 100) ** 2);

  if (19 <= old <= 24 && BMI < 22) {
    isFat = false;
  } else {
    isFat = true;
  }
  if (25 <= old <= 34 && BMI < 23) {
    isFat = false;
  } else {
    isFat = true;
  }
  if (35 <= old <= 44 && BMI < 24) {
    isFat = false;
  } else {
    isFat = true;
  }
  if (45 <= old <= 54 && BMI < 25) {
    isFat = false;
  } else {
    isFat = true;
  }
  if (55 <= old <= 64 && BMI < 26) {
    isFat = false;
  } else {
    isFat = true;
  }
  if (65 <= old && BMI < 27) {
    isFat = false;
  } else {
    isFat = true;
  }
  if (BMI < 27) {
    isFat = false;
  } else {
    isFat = true;
  }
  showModalHandlear(true);
}

function showModalHandlear(bool) {
  if (bool) {
    showModal.value = true;
    document.querySelector("#cardView").style.filter = "blur(4px)";
  } else {
    showModal.value = false;
    document.querySelector("#cardView").style.filter = "blur(0px)";
  }
}
</script>

<style scoped lang="css">
@import url("~/assets/CSS/card.css");
</style>