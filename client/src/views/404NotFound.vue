<template>
  <h2>404 not found</h2>
  <i>{{ $route.params.pathMatch }}</i> does not exist
</template>


<script>
export default {
  name: '404NotFound',
}
</script>

<style scoped>

</style>
