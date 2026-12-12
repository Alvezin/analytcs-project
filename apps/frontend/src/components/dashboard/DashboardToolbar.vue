<template>
  <section class="dashboard-toolbar" :aria-label="sectionLabel">
    <div class="dashboard-toolbar__heading">
      <div>
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
      </div>
      <div class="dashboard-toolbar__actions">
        <CountdownTimer v-bind="countdown" />
        <BaseButton variant="secondary" icon="filter" @click="$emit('open-filters')">{{ filterLabel }}</BaseButton>
      </div>
    </div>
    <FilterChips :chips="chips" :last-updated="lastUpdated" />
  </section>
</template>

<script>
import BaseButton from "../ui/BaseButton.vue";
import CountdownTimer from "../ui/CountdownTimer.vue";
import FilterChips from "./FilterChips.vue";
export default { name:"DashboardToolbar", components:{BaseButton,CountdownTimer,FilterChips}, emits:["open-filters"], props:{
  title:{type:String,required:true}, description:{type:String,required:true}, sectionLabel:{type:String,required:true}, filterLabel:{type:String,required:true}, chips:{type:Array,required:true}, lastUpdated:{type:String,required:true}, countdown:{type:Object,required:true}
} };
</script>

<style scoped>
.dashboard-toolbar { display:flex; flex-direction:column; gap:var(--space-md); }
.dashboard-toolbar__heading { display:flex; justify-content:space-between; align-items:center; gap:var(--space-lg); }
h1 { margin:0; font-family:var(--font-display); font-size:28px; line-height:36px; }
p { margin:4px 0 0; color:var(--color-on-surface-variant); }
.dashboard-toolbar__actions { display:flex; align-items:center; gap:var(--space-sm); }
@media (max-width:900px) { .dashboard-toolbar__heading { align-items:flex-start; flex-direction:column; } .dashboard-toolbar__actions { flex-wrap:wrap; } }
</style>
