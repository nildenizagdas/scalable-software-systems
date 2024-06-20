function setCookie(name, value) {
  // lives 1 year, path is root, sameSite=Lax is default
  document.cookie = `${name}=${value}; max-age=31536000; path=/; sameSite=Lax`;
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

function deleteCookie(name) {
  document.cookie = `${name}=; max-age=0; path=/; sameSite=Lax`;
}

// function logoutUser() {
//   deleteCookie('token')
//   deleteCookie('username')
//   localStorage.removeItem('username');
// }

module.exports = { getCookie, setCookie, deleteCookie};