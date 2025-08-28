function max_arreglo(n){
    a = 0
    n = n.length;
    for(1;n;1){
        a ++;
        if(a == n){
            return a;
        }else{
            continue
        };
    }

};

console.log(max_arreglo([1,2,3,4,5,6,7,8,9,10]));