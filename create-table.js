import { sql } from './db.js';

await

//sql `drop table if exists videos;`.then(() =>{

 //   console.log ('Tabela deletada com sucesso!');

//})

//

sql `CREATE TABLE IF NOT EXISTS videos (
    id TEXT PRIMARY KEY,
    title TEXT,
    description TEXT,
    duration INTEGER
);`
.then(() => {  
    console.log ('Tabela criada com sucesso!'); 
})