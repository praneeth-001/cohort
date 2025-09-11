const fs=require("fs");
const path=require("path");
fs.readFile("x.txt","UTF-8",function(err,data){
    console.log(data);
})

console.log(path.join(__dirname,"x.txt"));
