<script setup lang="ts">
import { ref } from 'vue';
import { evalNext, toModel } from './markov';

const from = ref("");
const first = ref("");
const p = ref(0);
const spd = ref(100);
const res = ref<string[]>([]);
let model: Map<string, string[]> | void;
function init(){
  p.value = 0;
  const gen = toModel(from.value);
  function req(){
    const gr = gen.next();
    if(gr.done){
      p.value = 1;
      model = gr.value;
      res.value = [first.value];
      setTimeout(function cb(){
        if(!model) return;
        const evres = evalNext(model, res.value.at(-1)??"")
        if(evres) res.value = [...res.value, evres];
        setTimeout(cb, spd.value)
      }, spd.value);
    }else{
      p.value = gr.value;
      requestAnimationFrame(req);
    }
  }
  req();
}
</script>

<template>
  <h1>まるこふ連鎖</h1>
  <table>
    <tbody>
      <tr><td>連鎖元</td><td><textarea v-model="from"></textarea></td></tr>
      <tr><td>最初</td><td><input type="text" v-model="first" maxlength="1"></td></tr>
      <tr><td>速度(ms)</td><td><input type="number" v-model.number="spd"></td></tr>
    </tbody>
  </table>
  <button @click="init">連鎖</button>
  <progress :value="p" max="1"></progress>
  <div>
    <span v-for="r in res">{{ r }}</span>
  </div>
</template>

<style scoped>
div{
  word-wrap: break-word;
}
</style>
