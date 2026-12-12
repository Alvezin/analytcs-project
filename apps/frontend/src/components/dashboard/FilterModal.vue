<template>
  <BaseModal v-model="model" :title="title" :close-label="closeLabel">
    <form class="filter-modal" @submit.prevent="$emit('apply')">
      <slot />
    </form>
    <template #footer>
      <BaseButton variant="tertiary" @click="clear">{{ clearLabel }}</BaseButton>
      <BaseButton variant="secondary" @click="close">{{ cancelLabel }}</BaseButton>
      <BaseButton variant="primary" @click="$emit('apply')">{{ applyLabel }}</BaseButton>
    </template>
  </BaseModal>
</template>

<script>
import BaseButton from "../ui/BaseButton.vue";
import BaseModal from "../ui/BaseModal.vue";
export default { name:"FilterModal", components:{BaseButton,BaseModal}, emits:["update:modelValue","apply","clear"], props:{modelValue:{type:Boolean,default:false},title:{type:String,required:true},closeLabel:{type:String,required:true},cancelLabel:{type:String,required:true},clearLabel:{type:String,required:true},applyLabel:{type:String,required:true}}, computed:{model:{get(){return this.modelValue;},set(value){this.$emit("update:modelValue",value);}}}, methods:{close(){this.model=false;},clear(){this.$emit("clear");},} };
</script>

<style scoped>
.filter-modal { display:flex; flex-direction:column; gap:var(--space-md); }
</style>
