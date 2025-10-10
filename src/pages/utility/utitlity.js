import { toast } from "react-toastify";

export const getStoreData=()=>{
    const storedData=localStorage.getItem("read");
    if(storedData){
        const storage=JSON.parse(storedData);
         return storage;
     
    }
    else {
        return [];
    }

}

export const addToDB=(id)=>{
    const addData=getStoreData();
    if(addData.includes(id)){
        toast("App has already added")
    }
    else{
        addData.push(id)
        const addBooks=JSON.stringify(addData);
        return localStorage.setItem("read",addBooks);
    }
}

export const removeFromDB = (id) => {
    const storedData = getStoreData(); 
    const updatedData = storedData.filter(appId => parseInt(appId) !== id);
    localStorage.setItem("read", JSON.stringify(updatedData));
    return updatedData;
}

