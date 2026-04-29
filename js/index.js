const listCollection = document.getElementsByTagName('li')
// console.log(listCollection);
for(const item of listCollection){
    console.log(item)
}

const headers = document.getElementsByTagName('h1')
for(const header of headers){
    console.log(header.innerHTML);
}


//querry selector all
const select = document.querySelectorAll('#querr span')