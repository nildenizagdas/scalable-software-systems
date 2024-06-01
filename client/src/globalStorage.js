import { reactive } from 'vue'

const userStorage = reactive({
  name: "",
  loggedIn: false,

  setLoggedIn(username) {
    this.loggedIn = true
    this.name = username
  },
  setLoggedOut() {
    this.name = ""
    this.loggedIn = false
  }
})

export default userStorage