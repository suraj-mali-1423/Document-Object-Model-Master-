let obj = { 
    Name : "Suraj  Mali ",
    Age : 166
}

function ABC(a , b  , c){
    console.log(this , a , b  , c); 
}

ABC.apply(obj , [1 ,2  ,3]);

// the {obj} is the vallue of the "this"....