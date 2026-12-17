<script lang="ts">
export default {
  data() {
    return {
      bookingCode: '',
    }
  },
  methods: {
    searchBooking() {
      const code = this.bookingCode.trim()
      this.$router.push({ path: '/booking', query: code ? { code } : {} })
    },
  },
}
</script>

<template>
  <header class="bg-primary text-white">
    <div class="container d-flex justify-content-between py-2">
      <router-link to="/" class="navbar-brand text-white">
        <strong>HOTEL</strong>
      </router-link>
      <nav class="nav nav-pills">
        <router-link to="/" class="nav-link text-white">Главная</router-link>
        <router-link to="/login" class="nav-link text-white">Вход</router-link>
        <router-link to="/logout" class="nav-link text-white">Выход</router-link>
      </nav>
      <form class="d-flex my-2" role="search" @submit.prevent="searchBooking">
        <div class="input-group">
          <input
            v-model="bookingCode"
            class="form-control"
            type="search"
            placeholder="Поиск заявки по коду"
            aria-label="Search"
          >
          <div class="input-group-append">
            <button class="btn btn-outline-light" type="submit">Найти</button>
          </div>
        </div>
      </form>
    </div>
  </header>
</template>
