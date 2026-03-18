const user = {
  name: 'Julia',
  age: 34,
  email: 'Julia@mail.ru',
};

function getUserDescription(user) {
  return `Name ${user.name}, Age ${user.age}, Email ${user.email} `;
}

//{
//return 'Name: ' + user.name + ', Age: ' + user.age + ', Email: ' + user.email;
//}

console.log(getUserDescription(user));
