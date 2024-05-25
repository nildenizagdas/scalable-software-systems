<template>
    <div>
        <form class="form">
            <input class="description" v-model="description">
        </form>
    </div>
</template>
  
<script>
  export default {
    props: ['propValue'],
    computed: {
      description: {
        get() {
          return this.propValue;
        },
        set(value) {
          this.$emit('update:propValue', value);
        }
      }
    }
  };
</script>
  
<style scoped>
</style>
  