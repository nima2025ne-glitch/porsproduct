let s = 0;
let dor = 0;
function test1(a){
    if (a == 2){
        dor = dor + 1;
    } else {
        dor += 0;
    }
    document.getElementById("btn").setAttribute("onclick", "test2(s)");
    s = 0;
    document.getElementById("h").innerHTML = "2 - پایتخت ایران کدام است؟"
    document.getElementById("1").innerHTML =  "تهران";
    document.getElementById("2").innerHTML =  "قزوین";
    document.getElementById("3").innerHTML =  "مشهد";
}
function test2(a){
    if (a == 1){
        dor = dor + 1;
    } else {
        dor += 0;
    }
    document.getElementById("btn").setAttribute("onclick", "test3(s)");
    s = 0;
    document.getElementById("h").innerHTML = "3 - دستمال من زیر کدام درخت گم شده؟"
    document.getElementById("1").innerHTML =  "گیلاس";
    document.getElementById("2").innerHTML =  "زردآلو";
    document.getElementById("3").innerHTML =  "آلبالو";
}
function test3(a){
    if (a == 3){
        dor = dor + 1;
    } else {
        dor += 0;
    }
    console.log(dor)
    document.getElementById("main").innerHTML = 
    '<div style="text-align: center;">' +
        '<h4>شما به</h4><br>' +
        '<h1>' + dor  + "/ 3" + '</h1><br>' +
        '<h3>سوالات پاسخ درست دادید</h3>' +
    '</div>';
}