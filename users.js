let message = "Marko";

const users = ["Rade", "Petar", "Marija", "Jovana"];

const korisnici = ["Marko", "Katarina", "Zoran", "Tanja"];

function listUsers() {
    console.log("Hello world!");
}


module.exports.message = message;
module.exports.users = users;
module.exports.listUsers = listUsers;
module.exports.korisnici = korisnici;


console.log(module);
