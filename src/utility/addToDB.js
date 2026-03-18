const getStoredBook = () =>{
    const storedBookSTR = localStorage.getItem('readList');

    if(storedBookSTR) {
        const storedBookData = JSON.parse(storedBookSTR)
        return storedBookData;
    }
    else {
        return [];
    }

}


const addToStoreDB = (id) => {
    const storedBookData = getStoredBook();

    if(storedBookData.includes(id)){
        alert("already Exist")

    }else{
        storedBookData.push(id);
        console.log(storedBookData)
        const bookData = JSON.stringify(storedBookData);
        localStorage.setItem('readList', bookData)
    }
}


export { addToStoreDB, getStoredBook };

