function getUser(id) {
  const users = [{ id: 1, name: "Ahmad" }, { id: 2, name: "Sara" }];
  let result;
  for (var i = 0; i < users.length; i++) {
    if (users[i].id == id) {
      result = users[i];
    }
  }
  return result;
}

function saveUser(user) {
  fetch("/api/users", {
    method: "POST",
    body: JSON.stringify(user),
  });

const u = getUser(1);
console.log(u.name);
saveUser({ name: "newUser", age: 25 });
