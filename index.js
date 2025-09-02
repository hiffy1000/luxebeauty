const userApiResponse = {
  id: 101,
  name: "Nasrat Balogun",
  email: "nasrat@example.com",
  phone: "+2349032342691",
  address: { city: "Benin City", state: "Edo", country: "Nigeria" },
  accountType: "Premium",
  isVerified: true,
};

// 1. Extract name, email, and city using destructuring.
// const arr = [userApiResponse.name, userApiResponse.email, userApiResponse.address.city];
// console.log(arr);
console.log(
  `${userApiResponse.name} ${userApiResponse.email} ${userApiResponse.address.city}`
);

const updatedInfo = { phone: "+2348100000000", isVerified: false };

// Merge updatedInfo into the original userApiResponse
const arr2 = { ...userApiResponse, ...updatedInfo };
console.log(arr2);

// From userApiResponse, remove 'id' and 'accountType' but keep the rest.
// const {id, accountType, ...others} = arr2;
// console.log( id, accountType, others);

// From userApiResponse, remove 'id' and 'accountType' but keep the rest.
const { id, accountType, ...others } = userApiResponse;
console.log(others);

// Merge them into one object to send to the API.
const defaultParams = {
  apiKey: "12345",
  format: "json",
};

const userParams = {
  search: "web development",
  limit: 10,
};

const addApi = { ...defaultParams, ...userParams };
console.log(addApi);

console.log(defaultParams.apiKey); //
// Create a function calculateAverage that accepts any number of scores.
function calculateAverage(...scores) {
  const total = scores.reduce((acc, score) => acc + score, 0);
  return scores.length ? total / scores.length : 0;
}
// API response (simulate)
const apiResponse = {
  id: 101,
  name: "John Doe",
  email: "john@example.com",
  role: "admin",
  active: true,
};

// Destructure only name and email
const { name, email } = { ...apiResponse };
console.log([name, email]); // Output: John Doe

const { role, active } = apiResponse;
console.log([id, role, active]); // Output: 101

// Merge using spread
const defaultSettings = {
  theme: "light",
  notifications: true,
  language: "en",
};

const apiSettings = {
  theme: "dark",
  language: "fr",
};

const mergesetting = { ...defaultSettings, ...apiSettings };
console.log(mergesetting);

// Separate password from user object
const user = {
  username: "nasrat",
  email: "nasrat@example.com",
  password: "secret123",
  role: "user",
};

const { password, ...otheruser } = user;
console.log(password, otheruser);

// Scenario: Create a function to handle a request body for user registration.
function userregistration() {
  console.log([`${user.username} ${user.email} ${user.role} ${user.password}`]);
}
userregistration();

// working with Set data structure
const setUser = new Set ([
'nasrat',
'info@email.com',
'password',
'password'
]);

const setingredient = new Set ([
'maggi',
'salt',
'maggi',
'password',
'tomato'
]);

console.log(setingredient);
const mergeset = setUser.union(setingredient);
console.log('union:', mergeset);
const intersectSet = setUser.intersection(setingredient);
console.log('intersection:', intersectSet);
const differentusers = setingredient.difference(setUser);
console.log('difference:', differentusers);

const surName = 'miss'+ ' Balogun'
console.log(surName);
const sumMary = 'Balogun' + ' nasrat'
console.log(sumMary.replace('Balogun', 'Mr Balogun'));
console.log(sumMary.slice(0,7));

// call back function
function