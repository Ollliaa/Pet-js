const age = 17.99;

function canVote(age) {
  if (age >= 18) {
    return 'can vote';
  } else {
    return 'too young';
  }
}
console.log(canVote(age));
