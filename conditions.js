const age = 17.99;

function canVote(age) {
  if (age >= 18) {
    return 'can vote';
  } else {
    return 'too young';
  }
}
console.log(canVote(age));

function vote(age) {
  return age > 1 ? 1 : 2;
}
console.log(vote(0));
console.log(vote(3));

function mayVote(age) {
  return age > 10 ? 'can vote' : 'Goobye';
}
console.log(mayVote(9));
console.log(mayVote(15));
