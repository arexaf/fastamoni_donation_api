// tests/load/functions.cjs

// Multiple test JWTs for users
const testUsers = [
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NTYyZDNmZTg2MDJkNjgwZDU2ZjdjMSIsImlhdCI6MTc2NzI2MzMxM30.Gz2RP07spdTDoGsx911oYRXhygEZq0v1kfPIUYCG-Ek",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NTU1ZGMzMWNlYmE5ZDgxY2M1MDNlZiIsImlhdCI6MTc2NzI2MzQ0Mn0.cq266BRxXigN0m6bMxeJw-n7twoh8x9NPyqa2g1rCkM"
];

// Multiple beneficiaries (simulate different recipients)
const beneficiaries = [
  "69562d3fe8602d680d56f7c1",
  "69555dc31ceba9d81cc503ef"
];

// Function to set random JWT, beneficiary, and amount
module.exports = {
  setRandomHeaders: function (context, events, done) {
    // Pick a random JWT
    const token = testUsers[Math.floor(Math.random() * testUsers.length)];
    context.vars.Authorization = `Bearer ${token}`;

    // Pick a random beneficiary
    context.vars.beneficiaryId = beneficiaries[Math.floor(Math.random() * beneficiaries.length)];

    // Pick a random amount between 50 and 1000
    context.vars.amount = Math.floor(Math.random() * (1000 - 50 + 1)) + 50;

    return done();
  }
};
