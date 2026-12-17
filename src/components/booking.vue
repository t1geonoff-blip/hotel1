<script lang="ts">
import { getBooking } from '../api/hotel'

export default {
  data() {
    return {
      searchInput: '',
      booking: null as any,
      loading: false,
      error: '',
    }
  },
  computed: {
    bookingCode(): string {
      const paramCode = typeof this.$route.params.code === 'string' ? this.$route.params.code : ''
      const queryCode = typeof this.$route.query.code === 'string' ? this.$route.query.code : ''
      return (paramCode || queryCode).trim()
    },
  },
  watch: {
    bookingCode() {
      this.loadBooking()
    },
  },
  mounted() {
    this.loadBooking()
  },
  methods: {
    async loadBooking() {
      const code = this.bookingCode
      this.searchInput = code
      this.booking = null
      this.error = ''

      if (!code) {
        return
      }

      this.loading = true
      try {
        this.booking = await getBooking(code)
      } catch (e: any) {
        this.error = e?.message || 'Не удалось загрузить заявку'
      } finally {
        this.loading = false
      }
    },
    submitSearch() {
      const code = this.searchInput.trim()
      this.$router.push({ path: '/booking', query: code ? { code } : {} })
    },
    formatGuestName(guest: any): string {
      return [guest.surname, guest.name, guest.patronymic].filter(Boolean).join(' ')
    },
  },
}
</script>

<template>
  <div class="container w-50 border bg-light mt-5">
    <section class="p-5">
      <div v-if="!bookingCode">
        <h2 class="mb-4">Поиск заявки на бронирование</h2>
        <form class="d-flex gap-2" @submit.prevent="submitSearch">
          <input
            v-model="searchInput"
            type="search"
            class="form-control"
            placeholder="Введите код заявки"
            required
          >
          <button type="submit" class="btn btn-primary">Найти</button>
        </form>
      </div>

      <div v-else-if="loading" class="alert alert-info mb-0">Загрузка заявки...</div>

      <div v-else-if="error" class="alert alert-danger mb-0">
        {{ error }}
      </div>

      <div v-else-if="booking">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h2>Заявка на бронирование номера</h2>
          <div class="badge bg-primary">
            <h2 class="mb-0">{{ booking.code || bookingCode }}</h2>
          </div>
        </div>

        <div v-if="booking.status" class="my-2">
          <b>Статус:</b> {{ booking.status?.name || booking.status }}
        </div>
        <div v-if="booking.arr_date || booking.dep_date" class="my-2">
          <b>Даты проживания:</b> {{ booking.arr_date }} — {{ booking.dep_date }}
        </div>
        <div class="my-2">
          <b>Категория номера:</b>
          {{ booking.room_category?.name || booking.room_category || booking.category?.name || '—' }}
        </div>
        <div class="my-2">
          <b>Email:</b> {{ booking.email || '—' }}
        </div>
        <div class="my-2">
          <b>Телефон:</b> {{ booking.phone || '—' }}
        </div>
        <div class="my-2">
          <b>Город:</b> {{ booking.city || '—' }}
        </div>

        <div v-if="booking.guests && booking.guests.length" class="row mt-4">
          <div v-for="(guest, index) in booking.guests" :key="index" class="col-6">
            <div class="card mb-4">
              <div class="card-header d-flex justify-content-between bg-secondary bg-opacity-75 text-white">
                <h5 class="card-title mb-0">
                  Гость №{{ Number(index) + 1 }}
                </h5>
              </div>
              <div class="card-body">
                <div><b>ФИО: </b>{{ formatGuestName(guest) }}</div>
                <div><b>Дата рождения: </b>{{ guest.birthday }}</div>
                <div><b>Пол: </b>{{ guest.gender }}</div>
                <div>
                  <b>Тип документа: </b>{{ guest.document_type?.name || guest.document_type || guest.document_type_id }}
                </div>
                <div><b>Номер документа: </b>{{ guest.document_number }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
