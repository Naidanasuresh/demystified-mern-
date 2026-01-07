




function counter(){
    let count=0;
    function increament(){
        count=count+1;
        console.log('count:',count)
        return count
    }
    function Decreament(){
        count=count-1
        console.log('count:',count)
        return count
    }

    const funcarr=[increament,Decreament];
    return funcarr
}

const {increament:increament,
    Decreament:Decreament}= counter();//Array destracturing

increament();
increament();
increament();
Decreament();
Decreament();