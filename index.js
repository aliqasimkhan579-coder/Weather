function checkWeather(){
    const cityRef=document.querySelector("#cityName");
const cityName=cityRef.value;
const weatherRes=fetch()
weatherRef=https://p2pclouds.up.railway.app/v1/learn/weather?city=Lahore


const weatherRef=document.querySelector("#weather");
weatherRes
.then((data)=>{
    return data.json();
})
.then((data)=>{
    const temp=data.current.temp_c;
    const locationName=data.location.name;
    const locationRegion=data.location.region;
weatherRef.innerHTML=`The temperature of${locationName}-${locationRegion} is${temp}celcius`;
})
.catch((error)=>{
    weatherRef.innerHTML="Something went wrong";
    console.log(error);
});

}