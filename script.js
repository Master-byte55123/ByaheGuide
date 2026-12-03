//routes for Yellow Bus in North Cotabato
const routesData={
    "mlang-kidapawan":{
        buttonLabel: "Mlang-Kidapawan",
        terminal: "Terminal:Overland(Kidapawan)",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Iqy6F8pNu33O9WyQI1FHQi9FbS_FwoiEr6rMBvsQZQ&s=10",
        time: "Est. Time of Arrival:35-50 mins (Yellow Bus)",
        price: "₱49 Regular/ ₱34 Student"
    },
    "mlang-tulunan": {
        buttonLabel: "M'lang To Tulunan",
        terminal: "Terminal: M'lang Integrated → Tulunan Highway Stop",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Iqy6F8pNu33O9WyQI1FHQi9FbS_FwoiEr6rMBvsQZQ&s=10",
        time: "Est. Time of arrival: 20-30 mins (Yellow Bus)",
        price: "₱30 Regular / ₱24 Student"
    },
    "mlang-tacurong": {
        buttonLabel: "M'lang To Tacurong",
        terminal: "Terminal: M'lang Integrated → Tacurong Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Iqy6F8pNu33O9WyQI1FHQi9FbS_FwoiEr6rMBvsQZQ&s=10",
        time: "Est. Time of arrival: 45-60 mins (Yellow Bus)",
        price: "₱115 Regular / ₱92 Student",
    },
    "mlang-koronadal": {
        buttonLabel: "M'lang To Koronadal (Marbel)",
        terminal: "Terminal: M'lang Integrated → Koronadal Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Iqy6F8pNu33O9WyQI1FHQi9FbS_FwoiEr6rMBvsQZQ&s=10",
        time: "Est. Time of arrival: 1.5 - 2 hrs (Yellow Bus)",
        price: "₱195 Regular / ₱156 Student"
    },
    "mlang-gensan": {
        buttonLabel: "M'lang To General Santos",
        terminal: "Terminal: M'lang Integrated → GenSan Bulaong Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8Iqy6F8pNu33O9WyQI1FHQi9FbS_FwoiEr6rMBvsQZQ&s=10",
        time: "Est. Time of arrival: 2.5 - 3 hrs (Yellow Bus)",
        price: "₱340 Regular / ₱272 Student"
    },
//Bus from Kidapawan City(Central)
"kidapawan-makilala": {
        buttonLabel: "Kidapawan To Makilala",
        terminal: "Terminal: Overland (Kidapawan) → Makilala Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 20-30 mins (Mindanao Star)",
        price: "₱30 Regular / ₱24 Student"
    },
    "kidapawan-matalam": {
        buttonLabel: "Kidapawan To Matalam",
        terminal: "Terminal: Overland (Kidapawan) → Matalam Highway",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 30-40 mins (Mindanao Star)",
        price: "₱55 Regular / ₱44 Student"
    },
    "kidapawan-kabacan": {
        buttonLabel: "Kidapawan To Kabacan",
        terminal: "Terminal: Overland (Kidapawan) → Kabacan Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 45-60 mins (Mindanao Star)",
        price: "₱80 Regular / ₱63 Student"
    },
    "kidapawan-midsayap": {
        buttonLabel: "Kidapawan To Midsayap",
        terminal: "Terminal: Overland (Kidapawan) → Midsayap Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 1.5 - 2 hrs (Mindanao Star)",
        price: "₱195 Regular / ₱156 Student"
    },
    "kidapawan-davao": {
        buttonLabel: "Kidapawan To Davao City",
        terminal: "Terminal: Overland (Kidapawan) → Ecoland Terminal Davao",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 2.5 - 3 hrs (Mindanao Star)",
        price: "₱305 Regular / ₱244 Student"
    },
    "kidapawan-gensan": {
        buttonLabel: "Kidapawan To General Santos",
        terminal: "Terminal: Overland (Kidapawan) → GenSan Bulaong Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMTsnEhkDOLpEzIC-RtQwd-Nw0lomNTZjB37luCcmhBg&s=10",
        time: "Est. Time of arrival: 3 - 3.5 hrs (Yellow Bus)",
        price: "₱365 Regular / ₱292 Student"
    },
//From Kabacan and Western North Cotabato(Mindanao Star)
"kabacan-makilala": {
        buttonLabel: "Kabacan To Makilala",
        terminal: "Terminal: Kabacan Terminal → Makilala Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 1 - 1.5 hrs (Mindanao Star)",
        price: "₱97 Regular / ₱77 Student"
    },
    "kabacan-carmen": {
        buttonLabel: "Kabacan To Carmen",
        terminal: "Terminal: Kabacan Terminal → Carmen Public Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWgnVNQJJ_H91WMBXyWCZaNpW3TueNIA4UA6lqsiY2Og&s=10",
        time: "Est. Time of arrival: 25-35 mins (Mindanao Star / RTMI)",
        price: "₱40 Regular / ₱32 Student"
    },
    "kabacan-pikit": {
        buttonLabel: "Kabacan To Pikit",
        terminal: "Terminal: Kabacan Terminal → Pikit Highway Stop",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 25-35 mins (Mindanao Star)",
        price: "₱45 Regular / ₱36 Student"
    },
    "kabacan-midsayap": {
        buttonLabel: "Kabacan To Midsayap",
        terminal: "Terminal: Kabacan Terminal → Midsayap Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 50-70 mins (Mindanao Star)",
        price: "₱110 Regular / ₱88 Student"
    },
    "kabacan-cotabato": {
        buttonLabel: "Kabacan To Cotabato City",
        terminal: "Terminal: Kabacan Terminal → Cotabato Bus Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 2 - 2.5 hrs (Mindanao Star)",
        price: "₱210 Regular / ₱168 Student"
    },
    "kabacan-davao": {
        buttonLabel: "Kabacan To Davao City",
        terminal: "Terminal: Kabacan Terminal → Ecoland Terminal Davao",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 3.5 - 4 hrs (Mindanao Star)",
        price: "₱395 Regular / ₱316 Student"
    },

    // --- NORTHERN & NORTHWESTERN TOWNS (RTMI & Mindanao Star) ---
    "midsayap-libungan": {
        buttonLabel: "Midsayap To Libungan",
        terminal: "Terminal: Midsayap Terminal → Libungan Highway",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 15-20 mins (Mindanao Star)",
        price: "₱25 Regular / ₱20 Student"
    },
    "midsayap-pigcawayan": {
        buttonLabel: "Midsayap To Pigcawayan",
        terminal: "Terminal: Midsayap Terminal → Pigcawayan Highway",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",
        time: "Est. Time of arrival: 25-35 mins (Mindanao Star)",
        price: "₱45 Regular / ₱36 Student"
    },
    "midsayap-cotabato": {
        buttonLabel: "Midsayap To Cotabato City",
        terminal: "Terminal: Midsayap Terminal → Cotabato Bus Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-k8xHVqD_MmZUhGDhZNFOS-PbJujMaK-wkt29TBAcnA&s=10",   
        time: "Est. Time of arrival: 50-70 mins (Mindanao Star)",
        price: "₱95 Regular / ₱76 Student"
    },
    "kidapawan-presroxas": {
        buttonLabel: "Kidapawan To President Roxas",
        terminal: "Terminal: Overland (Kidapawan) → Pres. Roxas Terminal",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpN9MffqpjZRW5-oGJFYwUDSlSN-5nvKkA8iazXnS6Lg&s=10",
        time: "Est. Time of arrival: 35-45 mins (Bus / Van)",
        price: "₱55 Regular / ₱44 Student"
    },
    "kidapawan-antipas": {
        buttonLabel: "Kidapawan To Antipas",
        terminal: "Terminal: Overland (Kidapawan) → Antipas Terminal",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpN9MffqpjZRW5-oGJFYwUDSlSN-5nvKkA8iazXnS6Lg&s=10",
        time: "Est. Time of arrival: 50-65 mins (Bus / Van)",
        price: "₱80 Regular / ₱64 Student"
    },
    "kidapawan-arakan": {
        buttonLabel: "Kidapawan To Arakan",
        terminal: "Terminal: Overland (Kidapawan) → Arakan Terminal",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIldHgRQB0SQRTIKnoya76BCHUSo6QipqylFFSRyxK3g&s=10",
        time: "Est. Time of arrival: 1.5 - 2 hrs (RTMI / Van)",
        price: "₱130 Regular / ₱104 Student"
    }
}



const routeList = document.getElementById("routeList");
const searchInput = document.getElementById("searchInput");

if (routeList){
    for(const[id,info] of Object.entries(routesData)){
        const box=document.createElement("div");
        box.className= "box";
        box.innerHTML= `<a href="Routes.html?id=${id}" class="route-title">${info.buttonLabel}</a>`;
        routeList.appendChild(box);
    }
if (searchInput){
    searchInput.addEventListener("input", function(){
        const filter= searchInput.value.toLowerCase();
        const cards=  document.querySelectorAll(".box");
        cards.forEach(card=> {
            const text=card.textContent.toLowerCase();
            card.style.display=text.includes(filter)? "block" : none;
        });
    });
}
}


const params = new URLSearchParams(window.location.search);
const routeId= params.get("id");

if (routeId && routesData[routeId]) {
    const selected = routesData[routeId];
    document.querySelector(".terminal"). textContent=selected.terminal 
    //For this query selector is used for class and u need to put period first before putting the nickname of that class
    document.getElementById("routeImage"). src= selected.image;
    document.querySelector(".student"). textContent=selected.student;
     document.querySelector(".time"). textContent=selected.time;
     document.querySelector(".price"). textContent=selected.price;

}
