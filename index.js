const userModule = require("./users");

let message = "Test";

console.log(message, userModule.message, userModule.users, userModule.korisnici);

userModule.listUsers();

const eventEmitter = require("events");
const emitter = new eventEmitter();

emitter.on("userRegistered", function(data) {
    console.log("Listener was called!" + data.username);
});

emitter.on("userRegistered", function(data) {
    console.log("Listener was called 2!" + data.password);
})

emitter.on("userRegistered", function(data) {
    console.log("Listener was called 3!" + data.email);
})

emitter.emit("userRegistered", {username: "Rade", password: "123", email: "rade@gmail.com"});

emitter.on("alarm", () => {
    console.log("Alarm was called!");
});

emitter.emit("alarm");

emitter.on("pozdrav", (ime) => {
    console.log(`Zdravo ${ime}`);
})
emitter.emit("pozdrav", "Rade");

emitter.on("login", (username, password) => {
    console.log(`Login ${username}, ${password}`);
})
emitter.emit("login", "Rade", "123");

emitter.on("narudžbinaKreirana", (id) => {
    console.log(`Narudžbina ${id} je kreirana`);
});

emitter.on("narudžbinaKreirana", (id) => {
    console.log(`Šaljem email za narudžbinu ${id}`);
})

emitter.emit("narudžbinaKreirana", 101);

