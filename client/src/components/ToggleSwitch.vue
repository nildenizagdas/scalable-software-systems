<template>
    <label class="flex items-center cursor-pointer select-none">
      <div class="relative">
        <input type="checkbox" class="sr-only" @change="handleCheckboxChange" />
        <div :class="isChecked ? 'bg-green-400' : 'bg-red-300'" 
        class="block h-7 rounded-full bg-gray-300 w-12"></div>
        <div
          :class="isChecked ? 'translate-x-full bg-green-600' : 'bg-red-500'"
          class="absolute flex items-center justify-center w-5 h-5 transition rounded-full text-lg text-gray-200 dot left-1 top-1"
        >
          <span v-if="isChecked">
            <font-awesome-icon :icon="['fas', 'check']"/>
          </span>
          <span v-else>
            <font-awesome-icon :icon="['fas', 'xmark']"/>
          </span>
        </div>
      </div>
    </label>
  </template>
  
  
<script>

export default {
  props: {
   isChecked: Boolean
  },
  methods: {
    handleCheckboxChange() {
      this.$emit('handleCheckboxChange')
    }
  }
};

</script>
  
<style scoped>

</style>
  