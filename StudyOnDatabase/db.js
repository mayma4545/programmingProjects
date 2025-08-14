const sql = require("mysql2")
const db = sql.createConnection({
    host: "localhost",
    user: "root",
    database: "test1"
})

db.connect(err => {
    if (err) {
      console.error('Error connecting to the database:', err);
      return;
    }
    console.log('Connected to the database');
  });

function getAll(){
    db.query("SELECT * FROM users",(err,result)=>{
    if(err) return console.log(err)
    console.log(result)
    })
}
function addUser(name,username, password){
    db.query(`INSERT INTO users (name, username, password) VALUES ('${name}',' ${username}', '${password}')`, (err,result)=>{
        if(err) return console.log(err)
        console.log("Done")
    })
}
class dbs{
    constructor(name){
        this.name = name
    }
    go() {
       return "hi"
    }
}

a = new dbs("japee")
module.exports = { 
    getAll,
    addUser
}
