function clique(){
    var valor = parseFloat(document.getElementById("num").value);
   
    let De = document.getElementById("numeros").value;
    let Para = document.getElementById("numeros1").value;

    if( De === "C" && Para === "B"){
        let F = (valor * 9/5) + 32;
        document.getElementById("exib").innerHTML="O resultado é:  " + F + "ºF" ;
        console.log(F); 
    }else if(De ==="C" && Para === "D"){
        let K = valor + 273.15;
        document.getElementById("exib").innerHTML="O resultado é: " + K + "ºK";
        console.log (K);
    }
    else if(De === "F" && Para === "A"){
        let C = (valor - 32) * 5/9;
        document.getElementById("exib").innerHTML="O resultado é: " + C + "ºC";
        console.log (C);
    }else if(De === "F" && Para === "D"){
        let K = (valor - 32) * 5/9 + 273.15;
        document.getElementById("exib").innerHTML="O resultado é: " + K + "ºK";
        console.log (K);
    }
    else if(De === "K" && Para === "A"){
        let C = valor - 273.15;
        document.getElementById("exib").innerHTML="O resultado é: " + C + "ºC";
        console.log (C);
    }else if(De === "K" && Para === "B"){
        let F = (valor - 273.15) * 9/5 + 32;
        document.getElementById("exib").innerHTML="O resultado é: " + F + "ºF";
        console.log (F);
    }
}