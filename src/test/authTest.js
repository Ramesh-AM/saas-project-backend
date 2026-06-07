const request =
require("supertest");

const app =
require("../app");

describe(
"Auth APIs",
()=>{

it(
"register user",
async()=>{

const response =
await request(app)
.post(
"/api/auth/register"
)
.send({

 name:"Test",

 email:
 "test@test.com",

 password:
 "123456"
});

expect(
 response.statusCode
).toBe(201);

});
});