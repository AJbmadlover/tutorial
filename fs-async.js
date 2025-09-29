const fs = require('fs'); //to access the file system

fs.readFile('./content/first.txt','utf8', (error,result)=>{ //creating a callback function, takes parameters error and result 
    if(error){
        console.log(error);
        return
    }
    let first = result;
    console.log(first);
        fs.readFile('./content/second.txt','utf8',(error,result)=>{
            if(error){
                console.log(error);
                return
            }   
            let second = result;
            console.log(second);
        }) 

            fs.writeFile('./content/fourth.txt',`hey, this is my fourth text file, and i created it with node js `,'utf-8', (error,result)=>{
                if(error){
                    console.log(error);
                return
                }
                console.log(`Fourth text succesfully created`); 
            })
})
