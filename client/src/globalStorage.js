import { reactive } from 'vue'

const userStorage = reactive({
  name: "",
  loggedIn: false,

  login(username) {
    this.loggedIn = true
    this.name = username
  },
  logout() {
    this.name = ""
    this.loggedIn = false
  }
})

export default userStorage